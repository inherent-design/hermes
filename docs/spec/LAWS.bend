import Base
import ./MODEL.bend as Model

law paused_never_dispatches:
  for ready: Bool
  for owner: Bool
  for unknown: Bool
  {Model.may_dispatch(ready, True{}, owner, unknown) == False{} : Bool}

law foreign_driver_never_dispatches:
  for unknown: Bool
  {Model.may_dispatch(True{}, False{}, False{}, unknown) == False{} : Bool}

law unknown_turn_never_dispatches:
  {Model.may_dispatch(True{}, False{}, True{}, True{}) == False{} : Bool}

law ready_owner_dispatches:
  {Model.may_dispatch(True{}, False{}, True{}, False{}) == True{} : Bool}

law missing_intent_never_enters:
  for entered: Bool
  {Model.may_effect(True{}, True{}, True{}, True{}, True{}, True{}, False{}, entered) == False{} : Bool}

law entered_effect_never_reenters:
  {Model.may_effect(True{}, True{}, True{}, True{}, True{}, True{}, True{}, True{}) == False{} : Bool}

law stale_source_never_enters:
  {Model.may_effect(True{}, True{}, False{}, True{}, True{}, True{}, True{}, False{}) == False{} : Bool}

law denied_effect_never_enters:
  {Model.may_effect(True{}, True{}, True{}, True{}, False{}, True{}, True{}, False{}) == False{} : Bool}

law admitted_effect_enters:
  {Model.may_effect(True{}, True{}, True{}, True{}, True{}, True{}, True{}, False{}) == True{} : Bool}

law running_driver_never_transfers:
  for effects_known: Bool
  {Model.may_transfer(True{}, False{}, effects_known) == False{} : Bool}

law unknown_effect_never_transfers:
  {Model.may_transfer(True{}, True{}, False{}) == False{} : Bool}
