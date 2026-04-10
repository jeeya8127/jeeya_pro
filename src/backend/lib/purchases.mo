import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import NoteTypes "../types/notes";
import PurchaseTypes "../types/purchases";

module {
  public type State = {
    notes : Map.Map<Common.NoteId, NoteTypes.Note>;
    purchases : Map.Map<Common.PurchaseId, PurchaseTypes.Purchase>;
    buyerPurchases : Map.Map<Common.UserId, List.List<Common.NoteId>>;
    var nextPurchaseId : Nat;
  };

  public func canViewNote(state : State, caller : Common.UserId, noteId : Common.NoteId) : Bool {
    // Seller can always view their own note
    switch (state.notes.get(noteId)) {
      case (null) false;
      case (?note) {
        if (note.sellerId == caller) return true;
        // Buyer can view if they have a purchase for this note
        switch (state.buyerPurchases.get(caller)) {
          case (null) false;
          case (?noteIds) noteIds.contains(noteId);
        };
      };
    };
  };

  public func getMyPurchases(state : State, buyerId : Common.UserId) : [PurchaseTypes.Purchase] {
    state.purchases.values().filter(func(p) {
      p.buyerId == buyerId
    }).toArray();
  };

  public func getEarnings(state : State, sellerId : Common.UserId) : Nat {
    state.purchases.values().filter(func(p) {
      switch (state.notes.get(p.noteId)) {
        case (null) false;
        case (?note) note.sellerId == sellerId;
      }
    }).foldLeft(0, func(acc : Nat, p : PurchaseTypes.Purchase) : Nat {
      acc + p.paidAmount
    });
  };

  public func recordPurchase(
    state : State,
    buyerId : Common.UserId,
    noteId : Common.NoteId,
    paidAmount : Nat,
    originalPrice : Nat,
    couponCode : ?Text,
    stripePaymentId : Text,
  ) : PurchaseTypes.Purchase {
    // Check not already purchased
    switch (state.buyerPurchases.get(buyerId)) {
      case (?existing) {
        if (existing.contains(noteId)) {
          Runtime.trap("Note already purchased");
        };
      };
      case null {};
    };

    let id = state.nextPurchaseId;
    state.nextPurchaseId += 1;
    let purchase : PurchaseTypes.Purchase = {
      id;
      noteId;
      buyerId;
      paidAmount;
      originalPrice;
      couponCode;
      purchasedAt = Time.now();
      stripePaymentId;
    };
    state.purchases.add(id, purchase);

    // Update buyer's purchased notes list
    let noteList = switch (state.buyerPurchases.get(buyerId)) {
      case (null) {
        let newList = List.empty<Common.NoteId>();
        state.buyerPurchases.add(buyerId, newList);
        newList;
      };
      case (?existing) existing;
    };
    noteList.add(noteId);

    // Increment sales count on note
    switch (state.notes.get(noteId)) {
      case (null) {};
      case (?note) { note.salesCount += 1 };
    };

    purchase;
  };
};
