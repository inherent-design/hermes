import Base
import ./MODEL.bend as Model
import ./LAWS.bend as Laws

def Laws.paused_never_dispatches(ready, owner, unknown):
  match ready:
    case False{}:
      {==}
    case True{}:
      {==}

def Laws.foreign_driver_never_dispatches(unknown):
  {==}

def Laws.unknown_turn_never_dispatches():
  {==}

def Laws.ready_owner_dispatches():
  {==}

def Laws.missing_intent_never_enters(entered):
  {==}

def Laws.entered_effect_never_reenters():
  {==}

def Laws.stale_source_never_enters():
  {==}

def Laws.denied_effect_never_enters():
  {==}

def Laws.admitted_effect_enters():
  {==}

def Laws.running_driver_never_transfers(effects_known):
  {==}

def Laws.unknown_effect_never_transfers():
  {==}
