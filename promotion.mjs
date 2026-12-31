// Money is expressed in integer minor units (e.g. cents). One period, one product.
export function matchRegularDay({price, cost, regularUnits, secondPrice,
                                 singles = 0, extraCost = 0}) {
  const fields = [price, cost, regularUnits, secondPrice, singles, extraCost];
  if (!fields.every(n => Number.isSafeInteger(n) && n >= 0 && n <= 10_000_000))
    throw new RangeError('Use whole numbers from 0 to 10,000,000.');
  if (cost >= price || secondPrice > price || !regularUnits)
    throw new RangeError('Check price, cost, discount and regular units.');
  const unit = price - cost;
  const pair = price + secondPrice - 2 * cost;
  const gap = unit * (regularUnits - singles) + extraCost;
  if (pair <= 0 && gap > 0) return null;
  const pairs = gap <= 0 ? 0 : Math.ceil(gap / pair);
  return {pairs, drinks: pairs * 2 + singles, contributionPerPair: pair};
}
