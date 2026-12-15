import Base

# Specification decisions only. Adapters must establish the supplied facts.
def may_dispatch(ready: Bool, paused: Bool, owner: Bool, unknown: Bool) -> Bool:
  Bool.and(ready, Bool.and(Bool.not(paused), Bool.and(owner, Bool.not(unknown))))

def may_effect(enrolled: Bool, policy: Bool, source: Bool, owner: Bool, allowed: Bool, checked: Bool, durable: Bool, entered: Bool) -> Bool:
  Bool.and(enrolled, Bool.and(policy, Bool.and(source, Bool.and(owner, Bool.and(allowed, Bool.and(checked, Bool.and(durable, Bool.not(entered))))))))

def may_transfer(paused: Bool, terminal: Bool, effects_known: Bool) -> Bool:
  Bool.and(paused, Bool.and(terminal, effects_known))
