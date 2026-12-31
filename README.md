# PairTally · Café promotion calculator

**[Try the free calculator](https://pairtally-cafe.yongxinzhou10.chatgpt.site/)** · [中文说明](#中文说明)

Would selling 50% more drinks make up for a half-price second drink? In this example, the café takes in more revenue but has **$25 less** left after variable costs.

| One day | Drinks | Sales | Variable costs | Contribution |
| --- | ---: | ---: | ---: | ---: |
| Regular price | 100 | $400 | $150 | $250 |
| Half off the second drink | 150 | $450 | $225 | $225 |
| First whole pair count to match $250 | 168 | $504 | $252 | $252 |

Each drink normally sells for $4 and costs $1.50 to make. A discounted pair brings in $6 and costs $3. Divide $250 by $3 and round **up** to 84 pairs. This assumes all drinks sell in pairs during the promotion, with no fees or additional costs. Fixed costs stay the same. Actual customer demand may change.

## Run the example

With Node.js installed, run `node test.mjs` in this directory. No packages or API keys are needed.

```js
import {matchRegularDay} from './promotion.mjs';

const result = matchRegularDay({
  price: 400, cost: 150, regularUnits: 100, secondPrice: 200
});
console.log(result.drinks); // 168
```

Enter money in whole cents. Use `singles` for any full-price drinks outside the pairs and `extraCost` for a one-off campaign expense. A null result means no number of pairs covers the shortfall. If contribution per pair is negative, additional pairs reduce contribution even if singles alone meet the goal.

The [full web app](https://pairtally-cafe.yongxinzhou10.chatgpt.site/) also includes sales fees, menu pricing, daily break-even volume and CSV exports.

## 中文说明

**[打开 PairTally](https://pairtally-cafe.yongxinzhou10.chatgpt.site/zh/)**。这个仓库只演示第二杯优惠的计算方法。换一个人民币例子，原价 16 元、单杯成本 6 元，平日卖 100 杯。假设促销时全部成对卖出，固定成本不变，忽略税费和额外支出。

| 第二杯实售价 | 两杯合计贡献 | 至少需卖 |
| --- | ---: | ---: |
| 12 元 | 16 元 | 126 杯 |
| 8 元 | 12 元 | 168 杯 |
| 0 元 | 4 元 | 500 杯 |

贡献等于销售额减去变动成本。该结果用于比较折扣，不能预测实际客流。代码输入金额以分为单位。反馈计算问题时，请只提供虚构算例，避免提交门店或客户隐私。
