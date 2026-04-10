module {
  public type EarningsPeriod = {
    weekStart : Int;
    weekEnd : Int;
    amount : Nat;
    periodLabel : Text;
  };

  public type EarningsTrend = {
    periods : [EarningsPeriod];
    totalEarned : Nat;
  };
};
