import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import CommissionTypes "../types/commission";

module {
  public type State = {
    commissions : List.List<CommissionTypes.CommissionRecord>;
    var nextCommissionId : CommissionTypes.CommissionId;
    var commissionRatePct : Nat;
  };

  public func recordCommission(
    state : State,
    noteId : Common.NoteId,
    buyerId : Common.UserId,
    sellerId : Common.UserId,
    saleAmount : Nat,
  ) : CommissionTypes.CommissionRecord {
    let commissionAmount = (saleAmount * state.commissionRatePct) / 100;
    let sellerAmount = if (saleAmount >= commissionAmount) saleAmount - commissionAmount else 0;

    let id = state.nextCommissionId;
    state.nextCommissionId += 1;

    let record : CommissionTypes.CommissionRecord = {
      id;
      noteId;
      buyerId;
      sellerId;
      saleAmount;
      commissionAmount;
      sellerAmount;
      timestamp = Time.now();
    };
    state.commissions.add(record);
    record;
  };

  public func getTotalCommission(state : State) : Nat {
    state.commissions.foldLeft(0, func(acc : Nat, r : CommissionTypes.CommissionRecord) : Nat {
      acc + r.commissionAmount
    });
  };

  public func getAllCommissions(state : State) : [CommissionTypes.CommissionRecord] {
    state.commissions.toArray();
  };

  public func getCommissionRate(state : State) : Nat {
    state.commissionRatePct;
  };

  public func setCommissionRate(state : State, newRate : Nat) : () {
    if (newRate > 100) Runtime.trap("Commission rate cannot exceed 100%");
    state.commissionRatePct := newRate;
  };
};
