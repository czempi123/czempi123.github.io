#!/bin/sh
# SessionStart hook pro task-observer (podle references/environments.md, v3.13.0).
# Do kontextu vloží aktivační blok a stav záznamu pozorování.
# Vypnutí: v .claude/settings.json nastav "task-observer@one-skill-to-rule-them-all": false
# (nebo `claude plugin disable task-observer@one-skill-to-rule-them-all --scope project`);
# hook pak mlčí.

OBS_WORKSPACE="/Users/vojtechczempka/Atlas"
settings="$OBS_WORKSPACE/.claude/settings.json"
grep -q '"task-observer@one-skill-to-rule-them-all": *true' "$settings" 2>/dev/null || exit 0

# Plugin leží v cache pod číslem verze; vezmi nejnovější.
OBS_SKILL_DIR=$(ls -d "$HOME"/.claude/plugins/cache/one-skill-to-rule-them-all/task-observer/*/skills/task-observer 2>/dev/null | sort -V | tail -n 1)
d="$OBS_WORKSPACE/skill-observations"
s="$OBS_SKILL_DIR"

emit() {
  m=$(printf '%s' "$1" | tr '\n' ' ' | sed 's/\\/\\\\/g; s/"/\\"/g' | tr -d '\000-\037')
  printf '{"hookSpecificOutput":{"hookEventName":"SessionStart","additionalContext":"%s"}}\n' "$m"
  exit 0
}

if [ -z "$s" ] || [ ! -f "$s/SKILL.md" ] || [ ! -f "$s/scripts/new-observation.sh" ]; then
  emit "task-observer is NOT INSTALLED (no SKILL.md or scripts/ under ~/.claude/plugins/cache/one-skill-to-rule-them-all/task-observer/): tell the user in your first reply and offer to reinstall the plugin. Do not invoke it and do not offer a review."
fi

open=$(find "$d/observation-log" -maxdepth 1 -name '*.md' ! -empty -exec awk '
  function out() { print (st ~ /^(actioned|declined|superseded|parked)$/ ? "x" : "o") }
  FNR==1 { if (NR>1) out(); st=""; fm=0; sub(/^\357\273\277/, "") }
  { sub(/\r$/, "") }
  /^---[[:space:]]*$/ { fm++; next }
  fm==1 && /^status:/ { st=$2; gsub(/["\047]/, "", st) }
  END { if (NR>0) out() }' {} + 2>/dev/null | grep -c o)
open=${open:-0}
last=$(tr -d '\r' 2>/dev/null < "$d/last-review-date.txt"); last=${last:-never}

msg="(task-observer activation block — template of v3.13.0)
Before the first tool call of any session, the first turn after a compaction included, and before writing or proposing a plan, invoke the task-observer skill AND run its Session Start Protocol: loading alone activates nothing, and a harness note not to re-execute earlier skills does not cover this protocol. The first call is one batch: an \`ls\` of the workspace path below, the skill load and its per-skill lookup. A host that requires its plan call first puts it in that batch, the protocol as its first item, revised after the scan. Every turn with a tool call counts, however simple it looks. Report a step you did not run in one line before the answer when the user can act on it; every skipped step is recorded in skill-observations/session-starts.log for the user. If the skill does not resolve, tell the user in your first reply, never only in a log, naming the probe (the skill listing, or the directory on disk); re-check the listing on every later turn with a tool call and run the protocol the first time it resolves. On disk but unlisted, or refused (\"Unknown skill\"): read its SKILL.md directly and run the protocol; that is the activation, said once.

After each task, list this session's observation records and append, in the same turn, a one-line summary of it to skill-observations/checkpoints.log (ids and titles, or \"none logged\" plus one line per user correction and per incident, each with why it is not an observation), never from memory. The reply names what was logged, or that nothing was, in one line; details are in that file. It catches a skill that never ran.

The task-observer workspace for this project is:
  $OBS_WORKSPACE
Every path the skill uses derives from that root, never from the working directory. A subagent dispatched by a session that runs this protocol does not run it and does not write to the log; it reports its findings to its caller.

The user's repositories live under:
  /Users/vojtechczempka/Atlas
Runs that cannot write here or get an approval answered write their output to:
  none
Findings about these skills also arrive through:
  none

Make the first tool call of this session one batched call that lists the task-observer workspace ($OBS_WORKSPACE), invokes the task-observer skill and runs bash \"$s/scripts/skill-load.sh\" \"$OBS_WORKSPACE\" task-observer; then run its Session Start Protocol. Observation files are created only by scripts/new-observation.sh in the skill directory, never by copying a header. The workspace lies in a public repository: skill-observations/ and skill-updates/ are git-ignored and must never be committed or pushed.
$open open observations in $d; last review: $last."

if [ "$open" -gt 0 ]; then
  cutoff=$(date -d '7 days ago' +%F 2>/dev/null || date -v-7d +%F)
  case "$last" in
    (never) msg="$msg Offer the review." ;;
    (*) [ "$(printf '%s\n%s\n' "$last" "$cutoff" | sort | head -1)" = "$last" ] && msg="$msg Offer the review." ;;
  esac
fi
emit "$msg"
