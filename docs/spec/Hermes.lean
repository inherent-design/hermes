import Std

namespace Hermes

def mayDispatch (ready paused owner unknown : Bool) : Bool :=
  ready && !paused && owner && !unknown

def mayEffect (enrolled policy source owner allowed checked durable entered : Bool) : Bool :=
  enrolled && policy && source && owner && allowed && checked && durable && !entered

def mayTransfer (paused terminal effectsKnown : Bool) : Bool :=
  paused && terminal && effectsKnown

theorem pausedNeverDispatches (ready owner unknown : Bool) :
    mayDispatch ready true owner unknown = false := by simp [mayDispatch]

theorem foreignDriverNeverDispatches (ready paused unknown : Bool) :
    mayDispatch ready paused false unknown = false := by simp [mayDispatch]

theorem unknownTurnNeverDispatches (ready paused owner : Bool) :
    mayDispatch ready paused owner true = false := by simp [mayDispatch]

theorem missingIntentNeverEnters (enrolled policy source owner allowed checked entered : Bool) :
    mayEffect enrolled policy source owner allowed checked false entered = false := by simp [mayEffect]

theorem enteredEffectNeverReenters (enrolled policy source owner allowed checked durable : Bool) :
    mayEffect enrolled policy source owner allowed checked durable true = false := by simp [mayEffect]

theorem staleSourceNeverEnters (enrolled policy owner allowed checked durable entered : Bool) :
    mayEffect enrolled policy false owner allowed checked durable entered = false := by simp [mayEffect]

theorem deniedEffectNeverEnters (enrolled policy source owner checked durable entered : Bool) :
    mayEffect enrolled policy source owner false checked durable entered = false := by simp [mayEffect]

theorem runningDriverNeverTransfers (paused effectsKnown : Bool) :
    mayTransfer paused false effectsKnown = false := by simp [mayTransfer]

theorem unknownEffectNeverTransfers (paused terminal : Bool) :
    mayTransfer paused terminal false = false := by simp [mayTransfer]

def rows (count : Nat) : List (List Bool) :=
  match count with
  | 0 => [[]]
  | n + 1 => (rows n).flatMap (fun rest => [false :: rest, true :: rest])

def bits (flags : List Bool) : String :=
  String.ofList (flags.map (fun flag => if flag then '1' else '0'))

def decide (name : String) (flags : List Bool) : Bool :=
  match name, flags with
  | "dispatch", [ready, paused, owner, unknown] => mayDispatch ready paused owner unknown
  | "effect", [enrolled, policy, source, owner, allowed, checked, durable, entered] =>
      mayEffect enrolled policy source owner allowed checked durable entered
  | "transfer", [paused, terminal, known] => mayTransfer paused terminal known
  | _, _ => false

def vectors : IO Unit := do
  for (name, count) in [("dispatch", 4), ("effect", 8), ("transfer", 3)] do
    for flags in rows count do
      IO.println s!"{name}:{bits flags}:{if decide name flags then "1" else "0"}"

#print axioms pausedNeverDispatches
#print axioms foreignDriverNeverDispatches
#print axioms unknownTurnNeverDispatches
#print axioms missingIntentNeverEnters
#print axioms enteredEffectNeverReenters
#print axioms staleSourceNeverEnters
#print axioms deniedEffectNeverEnters
#print axioms runningDriverNeverTransfers
#print axioms unknownEffectNeverTransfers

end Hermes

def main : IO Unit := Hermes.vectors
