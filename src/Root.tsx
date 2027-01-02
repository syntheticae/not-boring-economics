import React from "react";
import { Composition, Folder } from "remotion";
import {
  NBEBannerFacebook,
  NBEBannerYouTube,
  NBELogoV3EditorialDirect,
  NBELogoV3SignalRed,
} from "./brand/NBEBrandKit";
import { NBEVisualShowcase } from "./showcase/NBEVisualShowcase";
import { Ep01ThumbA, Ep01ThumbB, Ep01ThumbC } from "./episodes/ep01/Ep01Thumbnails";
import { Ep01PreviewOpen } from "./episodes/ep01/Ep01PreviewOpen";
import { Ep01Ch01ColdOpen } from "./episodes/ep01/chapters/Ep01Ch01ColdOpen";
import { Ep01Ch02AntiRetailer } from "./episodes/ep01/chapters/Ep01Ch02AntiRetailer";
import { Ep01Ch03LossLeaders } from "./episodes/ep01/chapters/Ep01Ch03LossLeaders";
import { Ep01Ch04Form10K } from "./episodes/ep01/chapters/Ep01Ch04Form10K";
import { Ep01Ch05ExecutiveFlywheel } from "./episodes/ep01/chapters/Ep01Ch05ExecutiveFlywheel";
import { Ep01Ch06CashFloat } from "./episodes/ep01/chapters/Ep01Ch06CashFloat";
import { Ep01Ch07Verdict } from "./episodes/ep01/chapters/Ep01Ch07Verdict";
import { getEp01Chapter } from "./episodes/ep01/chapters/chapterHelpers";
import { Ep01Teaser1Vertical } from "./episodes/ep01/verticals/Ep01Teaser1Vertical";
import { Ep01Short1Vertical } from "./episodes/ep01/verticals/Ep01Short1Vertical";
import { Ep01Short2Vertical } from "./episodes/ep01/verticals/Ep01Short2Vertical";
import { getEp01Vertical } from "./episodes/ep01/verticals/verticalHelpers";
import { Ep02ThumbA } from "./episodes/ep02/Ep02Thumbnails";
import { Ep02Ch01ColdOpen } from "./episodes/ep02/chapters/Ep02Ch01ColdOpen";
import { Ep02Ch02DataCenter } from "./episodes/ep02/chapters/Ep02Ch02DataCenter";
import { Ep02Ch03Fabless } from "./episodes/ep02/chapters/Ep02Ch03Fabless";
import { Ep02Ch04Form10K } from "./episodes/ep02/chapters/Ep02Ch04Form10K";
import { Ep02Ch05BankLoop } from "./episodes/ep02/chapters/Ep02Ch05BankLoop";
import { Ep02Ch06SupplyRisk } from "./episodes/ep02/chapters/Ep02Ch06SupplyRisk";
import { Ep02Ch07Verdict } from "./episodes/ep02/chapters/Ep02Ch07Verdict";
import { getEp02Chapter } from "./episodes/ep02/chapters/chapterHelpers";
import { Ep02Teaser1Vertical } from "./episodes/ep02/verticals/Ep02Teaser1Vertical";
import { Ep02Short1Vertical } from "./episodes/ep02/verticals/Ep02Short1Vertical";
import { Ep02Short2Vertical } from "./episodes/ep02/verticals/Ep02Short2Vertical";
import { getEp02Vertical } from "./episodes/ep02/verticals/verticalHelpers";
import { Ep03ThumbA } from "./episodes/ep03/Ep03Thumbnails";
import { Ep03Ch01ColdOpen } from "./episodes/ep03/chapters/Ep03Ch01ColdOpen";
import { Ep03Ch02FlyingMath } from "./episodes/ep03/chapters/Ep03Ch02FlyingMath";
import { Ep03Ch03AmexMachine } from "./episodes/ep03/chapters/Ep03Ch03AmexMachine";
import { Ep03Ch04FloatVault } from "./episodes/ep03/chapters/Ep03Ch04FloatVault";
import { Ep03Ch05Collateralized } from "./episodes/ep03/chapters/Ep03Ch05Collateralized";
import { Ep03Ch06Crackdown2026 } from "./episodes/ep03/chapters/Ep03Ch06Crackdown2026";
import { Ep03Ch07Verdict } from "./episodes/ep03/chapters/Ep03Ch07Verdict";
import { getEp03Chapter } from "./episodes/ep03/chapters/chapterHelpers";
import { Ep03Teaser1Vertical } from "./episodes/ep03/verticals/Ep03Teaser1Vertical";
import { Ep03Short1Vertical } from "./episodes/ep03/verticals/Ep03Short1Vertical";
import { Ep03Short2Vertical } from "./episodes/ep03/verticals/Ep03Short2Vertical";
import { getEp03Vertical } from "./episodes/ep03/verticals/verticalHelpers";
import { Ep04ThumbA } from "./episodes/ep04/Ep04Thumbnails";
import { Ep04Ch01ColdOpen } from "./episodes/ep04/chapters/Ep04Ch01ColdOpen";
import { Ep04Ch02WalmartFlip } from "./episodes/ep04/chapters/Ep04Ch02WalmartFlip";
import { Ep04Ch03AdTollbooth } from "./episodes/ep04/chapters/Ep04Ch03AdTollbooth";
import { Ep04Ch04SellerSqueeze } from "./episodes/ep04/chapters/Ep04Ch04SellerSqueeze";
import { Ep04Ch05CashFloat } from "./episodes/ep04/chapters/Ep04Ch05CashFloat";
import { Ep04Ch06AwsCapexBet } from "./episodes/ep04/chapters/Ep04Ch06AwsCapexBet";
import { Ep04Ch07Verdict } from "./episodes/ep04/chapters/Ep04Ch07Verdict";
import { getEp04Chapter } from "./episodes/ep04/chapters/chapterHelpers";
import { Ep04Teaser1Vertical } from "./episodes/ep04/verticals/Ep04Teaser1Vertical";
import { Ep04Short1Vertical } from "./episodes/ep04/verticals/Ep04Short1Vertical";
import { Ep04Short2Vertical } from "./episodes/ep04/verticals/Ep04Short2Vertical";
import { getEp04Vertical } from "./episodes/ep04/verticals/verticalHelpers";
import { Ep05ThumbA } from "./episodes/ep05/Ep05Thumbnails";
import { Ep05Ch01ColdOpen } from "./episodes/ep05/chapters/Ep05Ch01ColdOpen";
import { Ep05Ch02ConcertTrap } from "./episodes/ep05/chapters/Ep05Ch02ConcertTrap";
import { Ep05Ch03FeeSplit } from "./episodes/ep05/chapters/Ep05Ch03FeeSplit";
import { Ep05Ch04SponsorshipGold } from "./episodes/ep05/chapters/Ep05Ch04SponsorshipGold";
import { Ep05Ch05FloatBank } from "./episodes/ep05/chapters/Ep05Ch05FloatBank";
import { Ep05Ch06Antitrust2026 } from "./episodes/ep05/chapters/Ep05Ch06Antitrust2026";
import { Ep05Ch07Verdict } from "./episodes/ep05/chapters/Ep05Ch07Verdict";
import { getEp05Chapter } from "./episodes/ep05/chapters/chapterHelpers";
import { Ep05Teaser1Vertical } from "./episodes/ep05/verticals/Ep05Teaser1Vertical";
import { Ep05Short1Vertical } from "./episodes/ep05/verticals/Ep05Short1Vertical";
import { Ep05Short2Vertical } from "./episodes/ep05/verticals/Ep05Short2Vertical";
import { getEp05Vertical } from "./episodes/ep05/verticals/verticalHelpers";
import { Ep06ThumbA } from "./episodes/ep06/Ep06Thumbnails";
import { Ep06Ch01ColdOpen } from "./episodes/ep06/chapters/Ep06Ch01ColdOpen";
import { Ep06Ch02MozartTrap } from "./episodes/ep06/chapters/Ep06Ch02MozartTrap";
import { Ep06Ch03WageLink } from "./episodes/ep06/chapters/Ep06Ch03WageLink";
import { Ep06Ch04ChartOfCentury } from "./episodes/ep06/chapters/Ep06Ch04ChartOfCentury";
import { Ep06Ch05FactoryVsChair3D } from "./episodes/ep06/chapters/Ep06Ch05FactoryVsChair3D";
import { Ep06Ch06ThePlotTwist } from "./episodes/ep06/chapters/Ep06Ch06ThePlotTwist";
import { Ep06Ch07VerdictAndAI } from "./episodes/ep06/chapters/Ep06Ch07VerdictAndAI";
import { getEp06Chapter } from "./episodes/ep06/chapters/chapterHelpers";
import { Ep06Teaser1Vertical } from "./episodes/ep06/verticals/Ep06Teaser1Vertical";
import { Ep06Short1Vertical } from "./episodes/ep06/verticals/Ep06Short1Vertical";
import { Ep06Short2Vertical } from "./episodes/ep06/verticals/Ep06Short2Vertical";
import { getEp06Vertical } from "./episodes/ep06/verticals/verticalHelpers";
import { Ep07ThumbA } from "./episodes/ep07/Ep07Thumbnails";
import { Ep07Ch01ColdOpen } from "./episodes/ep07/chapters/Ep07Ch01ColdOpen";
import { Ep07Ch02TheBankLockout } from "./episodes/ep07/chapters/Ep07Ch02TheBankLockout";
import { Ep07Ch03PubsAsClearinghouses } from "./episodes/ep07/chapters/Ep07Ch03PubsAsClearinghouses";
import { Ep07Ch04EndorsedChequeMoney } from "./episodes/ep07/chapters/Ep07Ch04EndorsedChequeMoney";
import { Ep07Ch05VaultVsPub3D } from "./episodes/ep07/chapters/Ep07Ch05VaultVsPub3D";
import { Ep07Ch06HiddenCracks } from "./episodes/ep07/chapters/Ep07Ch06HiddenCracks";
import { Ep07Ch07WhatMoneyReallyIs } from "./episodes/ep07/chapters/Ep07Ch07WhatMoneyReallyIs";
import { getEp07Chapter } from "./episodes/ep07/chapters/chapterHelpers";
import { Ep07Teaser1Vertical } from "./episodes/ep07/verticals/Ep07Teaser1Vertical";
import { Ep07Short1Vertical } from "./episodes/ep07/verticals/Ep07Short1Vertical";
import { Ep07Short2Vertical } from "./episodes/ep07/verticals/Ep07Short2Vertical";
import { getEp07Vertical } from "./episodes/ep07/verticals/verticalHelpers";
import { Ep08ThumbA } from "./episodes/ep08/Ep08Thumbnails";
import { Ep08Ch01ColdOpen } from "./episodes/ep08/chapters/Ep08Ch01ColdOpen";
import { Ep08Ch02PaperProfitMirage } from "./episodes/ep08/chapters/Ep08Ch02PaperProfitMirage";
import { Ep08Ch03The200BillionFurnace } from "./episodes/ep08/chapters/Ep08Ch03The200BillionFurnace";
import { Ep08Ch04BorrowingInSevenCurrencies } from "./episodes/ep08/chapters/Ep08Ch04BorrowingInSevenCurrencies";
import { Ep08Ch05WaymoCutLoose3D } from "./episodes/ep08/chapters/Ep08Ch05WaymoCutLoose3D";
import { Ep08Ch06The561BillionBet } from "./episodes/ep08/chapters/Ep08Ch06The561BillionBet";
import { Ep08Ch07EndOfAssetLight } from "./episodes/ep08/chapters/Ep08Ch07EndOfAssetLight";
import { getEp08Chapter } from "./episodes/ep08/chapters/chapterHelpers";
import { Ep08Teaser1Vertical } from "./episodes/ep08/verticals/Ep08Teaser1Vertical";
import { Ep08Short1Vertical } from "./episodes/ep08/verticals/Ep08Short1Vertical";
import { Ep08Short2Vertical } from "./episodes/ep08/verticals/Ep08Short2Vertical";
import { getEp08Vertical } from "./episodes/ep08/verticals/verticalHelpers";
import { Ep09ThumbA } from "./episodes/ep09/Ep09Thumbnails";
import { Ep09Ch01ColdOpen } from "./episodes/ep09/chapters/Ep09Ch01ColdOpen";
import { Ep09Ch02PinFactoryScale } from "./episodes/ep09/chapters/Ep09Ch02PinFactoryScale";
import { Ep09Ch03JointStockCanals } from "./episodes/ep09/chapters/Ep09Ch03JointStockCanals";
import { Ep09Ch04TraderVsSovereign } from "./episodes/ep09/chapters/Ep09Ch04TraderVsSovereign";
import { Ep09Ch05MarketplaceToll3D } from "./episodes/ep09/chapters/Ep09Ch05MarketplaceToll3D";
import { Ep09Ch06CounterArgument } from "./episodes/ep09/chapters/Ep09Ch06CounterArgument";
import { Ep09Ch07SmithCEODecree } from "./episodes/ep09/chapters/Ep09Ch07SmithCEODecree";
import { getEp09Chapter } from "./episodes/ep09/chapters/chapterHelpers";
import { Ep09Teaser1Vertical } from "./episodes/ep09/verticals/Ep09Teaser1Vertical";
import { Ep09Short1Vertical } from "./episodes/ep09/verticals/Ep09Short1Vertical";
import { Ep09Short2Vertical } from "./episodes/ep09/verticals/Ep09Short2Vertical";
import { getEp09Vertical } from "./episodes/ep09/verticals/verticalHelpers";
import { Ep10ThumbA } from "./episodes/ep10/Ep10Thumbnails";
import { Ep10Ch01ColdOpen } from "./episodes/ep10/chapters/Ep10Ch01ColdOpen";
import { Ep10Ch02WhyMoneyFreezes } from "./episodes/ep10/chapters/Ep10Ch02WhyMoneyFreezes";
import { Ep10Ch03MiracleOfWorgl } from "./episodes/ep10/chapters/Ep10Ch03MiracleOfWorgl";
import { Ep10Ch04NineTimesFaster } from "./episodes/ep10/chapters/Ep10Ch04NineTimesFaster";
import { Ep10Ch05VelocityMachine3D } from "./episodes/ep10/chapters/Ep10Ch05VelocityMachine3D";
import { Ep10Ch06ModernGhosts } from "./episodes/ep10/chapters/Ep10Ch06ModernGhosts";
import { Ep10Ch07TwoJobsVerdict } from "./episodes/ep10/chapters/Ep10Ch07TwoJobsVerdict";
import { getEp10Chapter } from "./episodes/ep10/chapters/chapterHelpers";
import { Ep10Teaser1Vertical } from "./episodes/ep10/verticals/Ep10Teaser1Vertical";
import { Ep10Short1Vertical } from "./episodes/ep10/verticals/Ep10Short1Vertical";
import { Ep10Short2Vertical } from "./episodes/ep10/verticals/Ep10Short2Vertical";
import { getEp10Vertical } from "./episodes/ep10/verticals/verticalHelpers";
import { Ep11ThumbA } from "./episodes/ep11/Ep11Thumbnails";
import { Ep11Ch01ColdOpen } from "./episodes/ep11/chapters/Ep11Ch01ColdOpen";
import { Ep11Ch02The1993Split } from "./episodes/ep11/chapters/Ep11Ch02The1993Split";
import { Ep11Ch03The19BillionDecoy } from "./episodes/ep11/chapters/Ep11Ch03The19BillionDecoy";
import { Ep11Ch04Why37Brands } from "./episodes/ep11/chapters/Ep11Ch04Why37Brands";
import { Ep11Ch05AssetLightMachine3D } from "./episodes/ep11/chapters/Ep11Ch05AssetLightMachine3D";
import { Ep11Ch06NegativeEquityPeerAudit } from "./episodes/ep11/chapters/Ep11Ch06NegativeEquityPeerAudit";
import { Ep11Ch07TheFlagVerdict } from "./episodes/ep11/chapters/Ep11Ch07TheFlagVerdict";
import { getEp11Chapter } from "./episodes/ep11/chapters/chapterHelpers";
import { Ep11Teaser1Vertical } from "./episodes/ep11/verticals/Ep11Teaser1Vertical";
import { Ep11Short1Vertical } from "./episodes/ep11/verticals/Ep11Short1Vertical";
import { Ep11Short2Vertical } from "./episodes/ep11/verticals/Ep11Short2Vertical";
import { getEp11Vertical } from "./episodes/ep11/verticals/verticalHelpers";
import { Ep12ThumbA } from "./episodes/ep12/Ep12Thumbnails";
import { Ep12Ch01ColdOpen } from "./episodes/ep12/chapters/Ep12Ch01ColdOpen";
import { Ep12Ch02TheEscalationTrap } from "./episodes/ep12/chapters/Ep12Ch02TheEscalationTrap";
import { Ep12Ch03ClassroomToPennyAuctions } from "./episodes/ep12/chapters/Ep12Ch03ClassroomToPennyAuctions";
import { Ep12Ch04SpectrumBiddingWars } from "./episodes/ep12/chapters/Ep12Ch04SpectrumBiddingWars";
import { Ep12Ch05DollarTrapMachine3D } from "./episodes/ep12/chapters/Ep12Ch05DollarTrapMachine3D";
import { Ep12Ch06TheMathExit } from "./episodes/ep12/chapters/Ep12Ch06TheMathExit";
import { Ep12Ch07TheVerdict } from "./episodes/ep12/chapters/Ep12Ch07TheVerdict";
import { getEp12Chapter } from "./episodes/ep12/chapters/chapterHelpers";
import { Ep12Teaser1Vertical } from "./episodes/ep12/verticals/Ep12Teaser1Vertical";
import { Ep12Short1Vertical } from "./episodes/ep12/verticals/Ep12Short1Vertical";
import { Ep12Short2Vertical } from "./episodes/ep12/verticals/Ep12Short2Vertical";
import { getEp12Vertical } from "./episodes/ep12/verticals/verticalHelpers";
import { Ep13ThumbA } from "./episodes/ep13/Ep13Thumbnails";
import { Ep13Ch01ColdOpen } from "./episodes/ep13/chapters/Ep13Ch01ColdOpen";
import { Ep13Ch02SixFailedPlans } from "./episodes/ep13/chapters/Ep13Ch02SixFailedPlans";
import { Ep13Ch03TheFiscalTrap } from "./episodes/ep13/chapters/Ep13Ch03TheFiscalTrap";
import { Ep13Ch04TheVirtualCurrency } from "./episodes/ep13/chapters/Ep13Ch04TheVirtualCurrency";
import { Ep13Ch05TheDualClock3D } from "./episodes/ep13/chapters/Ep13Ch05TheDualClock3D";
import { Ep13Ch06JulyFirstCliff } from "./episodes/ep13/chapters/Ep13Ch06JulyFirstCliff";
import { Ep13Ch07TheHiddenBill } from "./episodes/ep13/chapters/Ep13Ch07TheHiddenBill";
import { getEp13Chapter } from "./episodes/ep13/chapters/chapterHelpers";
import { Ep13Teaser1Vertical } from "./episodes/ep13/verticals/Ep13Teaser1Vertical";
import { Ep13Short1Vertical } from "./episodes/ep13/verticals/Ep13Short1Vertical";
import { Ep13Short2Vertical } from "./episodes/ep13/verticals/Ep13Short2Vertical";
import { getEp13Vertical } from "./episodes/ep13/verticals/verticalHelpers";
import { Ep14ThumbA } from "./episodes/ep14/Ep14Thumbnails";
import { Ep14Ch01ColdOpen } from "./episodes/ep14/chapters/Ep14Ch01ColdOpen";
import { Ep14Ch02TheThirtyDollarSplit } from "./episodes/ep14/chapters/Ep14Ch02TheThirtyDollarSplit";
import { Ep14Ch03TheCaptiveInsuranceVault } from "./episodes/ep14/chapters/Ep14Ch03TheCaptiveInsuranceVault";
import { Ep14Ch04TheFiveBillionTaxIllusion } from "./episodes/ep14/chapters/Ep14Ch04TheFiveBillionTaxIllusion";
import { Ep14Ch05TheFloatEngine3D } from "./episodes/ep14/chapters/Ep14Ch05TheFloatEngine3D";
import { Ep14Ch06UberOneVsRivals } from "./episodes/ep14/chapters/Ep14Ch06UberOneVsRivals";
import { Ep14Ch07TheRobotaxiParadox } from "./episodes/ep14/chapters/Ep14Ch07TheRobotaxiParadox";
import { getEp14Chapter } from "./episodes/ep14/chapters/chapterHelpers";
import { Ep14Short1Vertical } from "./episodes/ep14/verticals/Ep14Short1Vertical";
import { Ep14Short2Vertical } from "./episodes/ep14/verticals/Ep14Short2Vertical";
import { getEp14Vertical } from "./episodes/ep14/verticals/verticalHelpers";
import { Ep15ThumbA } from "./episodes/ep15/Ep15Thumbnails";
import { Ep15Ch01ColdOpen } from "./episodes/ep15/chapters/Ep15Ch01ColdOpen";
import { Ep15Ch02The1945CigaretteStandard } from "./episodes/ep15/chapters/Ep15Ch02The1945CigaretteStandard";
import { Ep15Ch03TheTrayCutAndNineXBoard } from "./episodes/ep15/chapters/Ep15Ch03TheTrayCutAndNineXBoard";
import { Ep15Ch04TheFourHourNoodle } from "./episodes/ep15/chapters/Ep15Ch04TheFourHourNoodle";
import { Ep15Ch05TheClosedLoopMint3D } from "./episodes/ep15/chapters/Ep15Ch05TheClosedLoopMint3D";
import { Ep15Ch06The46StateMarkupAudit } from "./episodes/ep15/chapters/Ep15Ch06The46StateMarkupAudit";
import { Ep15Ch07WhatSoupTeachesAboutMoney } from "./episodes/ep15/chapters/Ep15Ch07WhatSoupTeachesAboutMoney";
import { EP15_CHAPTER_COMP_IDS, getEp15Chapter } from "./episodes/ep15/chapters/chapterHelpers";
import { Ep15Short1Vertical } from "./episodes/ep15/verticals/Ep15Short1Vertical";
import { Ep15Short2Vertical } from "./episodes/ep15/verticals/Ep15Short2Vertical";
import { EP15_VERTICAL_COMP_IDS, getEp15Vertical } from "./episodes/ep15/verticals/verticalHelpers";
import { Ep16ThumbA } from "./episodes/ep16/Ep16Thumbnails";
import { Ep16Ch01ColdOpen } from "./episodes/ep16/chapters/Ep16Ch01ColdOpen";
import { Ep16Ch02The1929BeachTrap } from "./episodes/ep16/chapters/Ep16Ch02The1929BeachTrap";
import { Ep16Ch03The1979PlotTwist } from "./episodes/ep16/chapters/Ep16Ch03The1979PlotTwist";
import { Ep16Ch04WhyStoresStillCluster } from "./episodes/ep16/chapters/Ep16Ch04WhyStoresStillCluster";
import { Ep16Ch05TheCornerTrap3D } from "./episodes/ep16/chapters/Ep16Ch05TheCornerTrap3D";
import { Ep16Ch06ThePharmacyReckoning } from "./episodes/ep16/chapters/Ep16Ch06ThePharmacyReckoning";
import { Ep16Ch07BeyondTheStreetCorner } from "./episodes/ep16/chapters/Ep16Ch07BeyondTheStreetCorner";
import { EP16_CHAPTER_COMP_IDS, getEp16Chapter } from "./episodes/ep16/chapters/chapterHelpers";
import { Ep16Short1Vertical } from "./episodes/ep16/verticals/Ep16Short1Vertical";
import { Ep16Short2Vertical } from "./episodes/ep16/verticals/Ep16Short2Vertical";
import { EP16_VERTICAL_COMP_IDS, getEp16Vertical } from "./episodes/ep16/verticals/verticalHelpers";
import { Ep17ThumbA } from "./episodes/ep17/Ep17Thumbnails";
import { Ep17Ch01ColdOpen } from "./episodes/ep17/chapters/Ep17Ch01ColdOpen";
import { Ep17Ch02TheHardwareBait } from "./episodes/ep17/chapters/Ep17Ch02TheHardwareBait";
import { Ep17Ch03TheFiveBillionTollbooth } from "./episodes/ep17/chapters/Ep17Ch03TheFiveBillionTollbooth";
import { Ep17Ch04ChoiceArchitectureAndWages } from "./episodes/ep17/chapters/Ep17Ch04ChoiceArchitectureAndWages";
import { Ep17Ch05TheCountertopSiphon3D } from "./episodes/ep17/chapters/Ep17Ch05TheCountertopSiphon3D";
import { Ep17Ch06ToastCapitalAndPeers } from "./episodes/ep17/chapters/Ep17Ch06ToastCapitalAndPeers";
import { Ep17Ch07TheCountertopVerdict } from "./episodes/ep17/chapters/Ep17Ch07TheCountertopVerdict";
import { EP17_CHAPTER_COMP_IDS, getEp17Chapter } from "./episodes/ep17/chapters/chapterHelpers";
import { Ep17Short1Vertical } from "./episodes/ep17/verticals/Ep17Short1Vertical";
import { Ep17Short2Vertical } from "./episodes/ep17/verticals/Ep17Short2Vertical";
import { EP17_VERTICAL_COMP_IDS, getEp17Vertical } from "./episodes/ep17/verticals/verticalHelpers";
import { Ep18ThumbA } from "./episodes/ep18/Ep18Thumbnails";
import { Ep18Ch01ColdOpen } from "./episodes/ep18/chapters/Ep18Ch01ColdOpen";
import { Ep18Ch02MaterialVsPositional } from "./episodes/ep18/chapters/Ep18Ch02MaterialVsPositional";
import { Ep18Ch03RationingByWaiting } from "./episodes/ep18/chapters/Ep18Ch03RationingByWaiting";
import { Ep18Ch04LotteriesAndShadowMarkets } from "./episodes/ep18/chapters/Ep18Ch04LotteriesAndShadowMarkets";
import { Ep18Ch05PositionalBottleneck3D } from "./episodes/ep18/chapters/Ep18Ch05PositionalBottleneck3D";
import { Ep18Ch06GeorgistDividendSolution } from "./episodes/ep18/chapters/Ep18Ch06GeorgistDividendSolution";
import { Ep18Ch07WhatMoneyActuallyIs } from "./episodes/ep18/chapters/Ep18Ch07WhatMoneyActuallyIs";
import { EP18_CHAPTER_COMP_IDS, getEp18Chapter } from "./episodes/ep18/chapters/chapterHelpers";
import { Ep18Short1Vertical } from "./episodes/ep18/verticals/Ep18Short1Vertical";
import { Ep18Short2Vertical } from "./episodes/ep18/verticals/Ep18Short2Vertical";
import { EP18_VERTICAL_COMP_IDS, getEp18Vertical } from "./episodes/ep18/verticals/verticalHelpers";
import { Ep19ThumbA } from "./episodes/ep19/Ep19Thumbnails";
import { Ep19Ch01ColdOpen } from "./episodes/ep19/chapters/Ep19Ch01ColdOpen";
import { Ep19Ch02NetworkInertia } from "./episodes/ep19/chapters/Ep19Ch02NetworkInertia";
import { Ep19Ch03CommodityFloor } from "./episodes/ep19/chapters/Ep19Ch03CommodityFloor";
import { Ep19Ch04MobileDollarLeap } from "./episodes/ep19/chapters/Ep19Ch04MobileDollarLeap";
import { Ep19Ch05StatelessVault3D } from "./episodes/ep19/chapters/Ep19Ch05StatelessVault3D";
import { Ep19Ch06PaperDecay2026 } from "./episodes/ep19/chapters/Ep19Ch06PaperDecay2026";
import { Ep19Ch07WhatBacksMoney } from "./episodes/ep19/chapters/Ep19Ch07WhatBacksMoney";
import { EP19_CHAPTER_COMP_IDS, getEp19Chapter } from "./episodes/ep19/chapters/chapterHelpers";
import { Ep19Short1Vertical } from "./episodes/ep19/verticals/Ep19Short1Vertical";
import { Ep19Short2Vertical } from "./episodes/ep19/verticals/Ep19Short2Vertical";
import { EP19_VERTICAL_COMP_IDS, getEp19Vertical } from "./episodes/ep19/verticals/verticalHelpers";
import { Ep20ThumbA } from "./episodes/ep20/Ep20Thumbnails";
import { Ep20Ch01ColdOpen } from "./episodes/ep20/chapters/Ep20Ch01ColdOpen";
import { Ep20Ch02EightIsGreat } from "./episodes/ep20/chapters/Ep20Ch02EightIsGreat";
import { Ep20Ch03BalanceSheetCage } from "./episodes/ep20/chapters/Ep20Ch03BalanceSheetCage";
import { Ep20Ch04ForegoneCompounding } from "./episodes/ep20/chapters/Ep20Ch04ForegoneCompounding";
import { Ep20Ch05CapVault3D } from "./episodes/ep20/chapters/Ep20Ch05CapVault3D";
import { Ep20Ch06RegionalSpillover } from "./episodes/ep20/chapters/Ep20Ch06RegionalSpillover";
import { Ep20Ch07Unshackled2026 } from "./episodes/ep20/chapters/Ep20Ch07Unshackled2026";
import { EP20_CHAPTER_COMP_IDS, getEp20Chapter } from "./episodes/ep20/chapters/chapterHelpers";
import { Ep20Short1Vertical } from "./episodes/ep20/verticals/Ep20Short1Vertical";
import { Ep20Short2Vertical } from "./episodes/ep20/verticals/Ep20Short2Vertical";
import { EP20_VERTICAL_COMP_IDS, getEp20Vertical } from "./episodes/ep20/verticals/verticalHelpers";
import { Ep21ThumbA } from "./episodes/ep21/Ep21Thumbnails";
import { Ep21Ch01ColdOpen } from "./episodes/ep21/chapters/Ep21Ch01ColdOpen";
import { Ep21Ch02RepugnantMarket } from "./episodes/ep21/chapters/Ep21Ch02RepugnantMarket";
import { Ep21Ch03MatchingEngine } from "./episodes/ep21/chapters/Ep21Ch03MatchingEngine";
import { Ep21Ch04DominoChains } from "./episodes/ep21/chapters/Ep21Ch04DominoChains";
import { Ep21Ch05SwapChain3D } from "./episodes/ep21/chapters/Ep21Ch05SwapChain3D";
import { Ep21Ch06HiddenFrictions } from "./episodes/ep21/chapters/Ep21Ch06HiddenFrictions";
import { Ep21Ch07PriceFreeMarkets } from "./episodes/ep21/chapters/Ep21Ch07PriceFreeMarkets";
import { EP21_CHAPTER_COMP_IDS, getEp21Chapter } from "./episodes/ep21/chapters/chapterHelpers";
import { Ep21Short1Vertical } from "./episodes/ep21/verticals/Ep21Short1Vertical";
import { Ep21Short2Vertical } from "./episodes/ep21/verticals/Ep21Short2Vertical";
import { EP21_VERTICAL_COMP_IDS, getEp21Vertical } from "./episodes/ep21/verticals/verticalHelpers";
import { Ep22ThumbA } from "./episodes/ep22/Ep22Thumbnails";
import { Ep22Ch01ColdOpen } from "./episodes/ep22/chapters/Ep22Ch01ColdOpen";
import { Ep22Ch02BeckerParadox } from "./episodes/ep22/chapters/Ep22Ch02BeckerParadox";
import { Ep22Ch03AllocationLedger } from "./episodes/ep22/chapters/Ep22Ch03AllocationLedger";
import { Ep22Ch04FoundationMoat } from "./episodes/ep22/chapters/Ep22Ch04FoundationMoat";
import { Ep22Ch05BoutiqueVault3D } from "./episodes/ep22/chapters/Ep22Ch05BoutiqueVault3D";
import { Ep22Ch06BulleContradiction } from "./episodes/ep22/chapters/Ep22Ch06BulleContradiction";
import { Ep22Ch07GlobalBlueprint } from "./episodes/ep22/chapters/Ep22Ch07GlobalBlueprint";
import { EP22_CHAPTER_COMP_IDS, getEp22Chapter } from "./episodes/ep22/chapters/chapterHelpers";
import { Ep22Short1Vertical } from "./episodes/ep22/verticals/Ep22Short1Vertical";
import { Ep22Short2Vertical } from "./episodes/ep22/verticals/Ep22Short2Vertical";
import { EP22_VERTICAL_COMP_IDS, getEp22Vertical } from "./episodes/ep22/verticals/verticalHelpers";
import { Ep23ThumbA } from "./episodes/ep23/Ep23Thumbnails";
import { Ep23Ch01ColdOpen } from "./episodes/ep23/chapters/Ep23Ch01ColdOpen";
import { Ep23Ch02MarginChasm } from "./episodes/ep23/chapters/Ep23Ch02MarginChasm";
import { Ep23Ch03LeaseStack } from "./episodes/ep23/chapters/Ep23Ch03LeaseStack";
import { Ep23Ch04LandMythBust } from "./episodes/ep23/chapters/Ep23Ch04LandMythBust";
import { Ep23Ch05CornerVault3D } from "./episodes/ep23/chapters/Ep23Ch05CornerVault3D";
import { Ep23Ch06DebtAndRisk } from "./episodes/ep23/chapters/Ep23Ch06DebtAndRisk";
import { Ep23Ch07GlobalTakeaway } from "./episodes/ep23/chapters/Ep23Ch07GlobalTakeaway";
import { EP23_CHAPTER_COMP_IDS, getEp23Chapter } from "./episodes/ep23/chapters/chapterHelpers";
import { Ep23Short1Vertical } from "./episodes/ep23/verticals/Ep23Short1Vertical";
import { Ep23Short2Vertical } from "./episodes/ep23/verticals/Ep23Short2Vertical";
import { EP23_VERTICAL_COMP_IDS, getEp23Vertical } from "./episodes/ep23/verticals/verticalHelpers";
import { Ep24ThumbA } from "./episodes/ep24/Ep24Thumbnails";
import { Ep24Ch01ColdOpen } from "./episodes/ep24/chapters/Ep24Ch01ColdOpen";
import { Ep24Ch02DeliveryTrap } from "./episodes/ep24/chapters/Ep24Ch02DeliveryTrap";
import { Ep24Ch03ShortReversal } from "./episodes/ep24/chapters/Ep24Ch03ShortReversal";
import { Ep24Ch04CongressAndCourt } from "./episodes/ep24/chapters/Ep24Ch04CongressAndCourt";
import { Ep24Ch05VaultDiorama3D } from "./episodes/ep24/chapters/Ep24Ch05VaultDiorama3D";
import { Ep24Ch06VolatilityParadox } from "./episodes/ep24/chapters/Ep24Ch06VolatilityParadox";
import { Ep24Ch07ModernLegacy } from "./episodes/ep24/chapters/Ep24Ch07ModernLegacy";
import { EP24_CHAPTER_COMP_IDS, getEp24Chapter } from "./episodes/ep24/chapters/chapterHelpers";
import { Ep24Short1Vertical } from "./episodes/ep24/verticals/Ep24Short1Vertical";
import { Ep24Short2Vertical } from "./episodes/ep24/verticals/Ep24Short2Vertical";
import { EP24_VERTICAL_COMP_IDS, getEp24Vertical } from "./episodes/ep24/verticals/verticalHelpers";
import { Ep25ThumbA } from "./episodes/ep25/Ep25Thumbnails";
import { Ep25Ch01ColdOpen } from "./episodes/ep25/chapters/Ep25Ch01ColdOpen";
import { Ep25Ch02TollMath } from "./episodes/ep25/chapters/Ep25Ch02TollMath";
import { Ep25Ch03Accident1995 } from "./episodes/ep25/chapters/Ep25Ch03Accident1995";
import { Ep25Ch04DomainLottery } from "./episodes/ep25/chapters/Ep25Ch04DomainLottery";
import { Ep25Ch05IslandDiorama } from "./episodes/ep25/chapters/Ep25Ch05IslandDiorama";
import { Ep25Ch06RenewalCliff } from "./episodes/ep25/chapters/Ep25Ch06RenewalCliff";
import { Ep25Ch07DigitalNorway } from "./episodes/ep25/chapters/Ep25Ch07DigitalNorway";
import { EP25_CHAPTER_COMP_IDS, getEp25Chapter } from "./episodes/ep25/chapters/chapterHelpers";
import { Ep25Short1Vertical } from "./episodes/ep25/verticals/Ep25Short1Vertical";
import { Ep25Short2Vertical } from "./episodes/ep25/verticals/Ep25Short2Vertical";
import { EP25_VERTICAL_COMP_IDS, getEp25Vertical } from "./episodes/ep25/verticals/verticalHelpers";
import { Ep26ThumbA } from "./episodes/ep26/Ep26Thumbnails";
import { Ep26Ch01BalanceSheetHook } from "./episodes/ep26/chapters/Ep26Ch01BalanceSheetHook";
import { Ep26Ch02FloatOrigins } from "./episodes/ep26/chapters/Ep26Ch02FloatOrigins";
import { Ep26Ch03ZeroPercentMath } from "./episodes/ep26/chapters/Ep26Ch03ZeroPercentMath";
import { Ep26Ch04BreakageEngine } from "./episodes/ep26/chapters/Ep26Ch04BreakageEngine";
import { Ep26Ch05VaultLoop3D } from "./episodes/ep26/chapters/Ep26Ch05VaultLoop3D";
import { Ep26Ch06PeerComparison } from "./episodes/ep26/chapters/Ep26Ch06PeerComparison";
import { Ep26Ch07LimitsAndReality } from "./episodes/ep26/chapters/Ep26Ch07LimitsAndReality";
import { EP26_CHAPTER_COMP_IDS, getEp26Chapter } from "./episodes/ep26/chapters/chapterHelpers";
import { Ep26Short1Vertical } from "./episodes/ep26/verticals/Ep26Short1Vertical";
import { Ep26Short2Vertical } from "./episodes/ep26/verticals/Ep26Short2Vertical";
import { EP26_VERTICAL_COMP_IDS, getEp26Vertical } from "./episodes/ep26/verticals/verticalHelpers";
import { Ep27ThumbA } from "./episodes/ep27/Ep27Thumbnails";
import { Ep27Ch01PriceParadoxHook } from "./episodes/ep27/chapters/Ep27Ch01PriceParadoxHook";
import { Ep27Ch02HarborGangMap } from "./episodes/ep27/chapters/Ep27Ch02HarborGangMap";
import { Ep27Ch03RopeCuttingLadder } from "./episodes/ep27/chapters/Ep27Ch03RopeCuttingLadder";
import { Ep27Ch04TailNotchRulebook } from "./episodes/ep27/chapters/Ep27Ch04TailNotchRulebook";
import { Ep27Ch05Commons3DStage } from "./episodes/ep27/chapters/Ep27Ch05Commons3DStage";
import { Ep27Ch06CodCounterfactual } from "./episodes/ep27/chapters/Ep27Ch06CodCounterfactual";
import { Ep27Ch07WarmingStressTest } from "./episodes/ep27/chapters/Ep27Ch07WarmingStressTest";
import { EP27_CHAPTER_COMP_IDS, getEp27Chapter } from "./episodes/ep27/chapters/chapterHelpers";
import { Ep27Short1Vertical } from "./episodes/ep27/verticals/Ep27Short1Vertical";
import { Ep27Short2Vertical } from "./episodes/ep27/verticals/Ep27Short2Vertical";
import { EP27_VERTICAL_COMP_IDS, getEp27Vertical } from "./episodes/ep27/verticals/verticalHelpers";
import { Ep28ThumbA } from "./episodes/ep28/Ep28Thumbnails";
import { Ep28Ch01ShrinkParadoxHook } from "./episodes/ep28/chapters/Ep28Ch01ShrinkParadoxHook";
import { Ep28Ch02PayrollSpreadsheetDream } from "./episodes/ep28/chapters/Ep28Ch02PayrollSpreadsheetDream";
import { Ep28Ch03TheMarginTrap } from "./episodes/ep28/chapters/Ep28Ch03TheMarginTrap";
import { Ep28Ch04TheBananaTrickAndErrors } from "./episodes/ep28/chapters/Ep28Ch04TheBananaTrickAndErrors";
import { Ep28Ch05KioskLeakage3D } from "./episodes/ep28/chapters/Ep28Ch05KioskLeakage3D";
import { Ep28Ch06TheGreatRetailRetreat } from "./episodes/ep28/chapters/Ep28Ch06TheGreatRetailRetreat";
import { Ep28Ch07ExpressKiosksAndAIVision } from "./episodes/ep28/chapters/Ep28Ch07ExpressKiosksAndAIVision";
import { EP28_CHAPTER_COMP_IDS, getEp28Chapter } from "./episodes/ep28/chapters/chapterHelpers";
import { Ep28Short1Vertical } from "./episodes/ep28/verticals/Ep28Short1Vertical";
import { Ep28Short2Vertical } from "./episodes/ep28/verticals/Ep28Short2Vertical";
import { EP28_VERTICAL_COMP_IDS, getEp28Vertical } from "./episodes/ep28/verticals/verticalHelpers";
import { Ep29ThumbA } from "./episodes/ep29/Ep29Thumbnails";
import { Ep29Ch01TollBoothHook } from "./episodes/ep29/chapters/Ep29Ch01TollBoothHook";
import { Ep29Ch02FresnoChaosOrigin } from "./episodes/ep29/chapters/Ep29Ch02FresnoChaosOrigin";
import { Ep29Ch03TheTollMath } from "./episodes/ep29/chapters/Ep29Ch03TheTollMath";
import { Ep29Ch04ZeroRiskMachine } from "./episodes/ep29/chapters/Ep29Ch04ZeroRiskMachine";
import { Ep29Ch05TollBridge3D } from "./episodes/ep29/chapters/Ep29Ch05TollBridge3D";
import { Ep29Ch06RegulationThreat } from "./episodes/ep29/chapters/Ep29Ch06RegulationThreat";
import { Ep29Ch07TollBoothTakeaway } from "./episodes/ep29/chapters/Ep29Ch07TollBoothTakeaway";
import { EP29_CHAPTER_COMP_IDS, getEp29Chapter } from "./episodes/ep29/chapters/chapterHelpers";
import { Ep29Short1Vertical } from "./episodes/ep29/verticals/Ep29Short1Vertical";
import { Ep29Short2Vertical } from "./episodes/ep29/verticals/Ep29Short2Vertical";
import { EP29_VERTICAL_COMP_IDS, getEp29Vertical } from "./episodes/ep29/verticals/verticalHelpers";
import { Ep30ThumbA } from "./episodes/ep30/Ep30Thumbnails";
import { Ep30Ch01HiddenCityHook } from "./episodes/ep30/chapters/Ep30Ch01HiddenCityHook";
import { Ep30Ch02DeregulationOrigin } from "./episodes/ep30/chapters/Ep30Ch02DeregulationOrigin";
import { Ep30Ch03FortressHubMath } from "./episodes/ep30/chapters/Ep30Ch03FortressHubMath";
import { Ep30Ch04YieldManagementEngine } from "./episodes/ep30/chapters/Ep30Ch04YieldManagementEngine";
import { Ep30Ch05HubSpokeRunway3D } from "./episodes/ep30/chapters/Ep30Ch05HubSpokeRunway3D";
import { Ep30Ch06SkiplaggedLawsuits } from "./episodes/ep30/chapters/Ep30Ch06SkiplaggedLawsuits";
import { Ep30Ch07CrossSubsidyTrap } from "./episodes/ep30/chapters/Ep30Ch07CrossSubsidyTrap";
import { EP30_CHAPTER_COMP_IDS, getEp30Chapter } from "./episodes/ep30/chapters/chapterHelpers";
import { Ep30Short1Vertical } from "./episodes/ep30/verticals/Ep30Short1Vertical";
import { Ep30Short2Vertical } from "./episodes/ep30/verticals/Ep30Short2Vertical";
import { EP30_VERTICAL_COMP_IDS, getEp30Vertical } from "./episodes/ep30/verticals/verticalHelpers";
import { Ep31ThumbA } from "./episodes/ep31/Ep31Thumbnails";
import { Ep31Ch01MarkupParadoxHook } from "./episodes/ep31/chapters/Ep31Ch01MarkupParadoxHook";
import { Ep31Ch02PourCostIllusion } from "./episodes/ep31/chapters/Ep31Ch02PourCostIllusion";
import { Ep31Ch03PrimeCostSqueeze } from "./episodes/ep31/chapters/Ep31Ch03PrimeCostSqueeze";
import { Ep31Ch04EmptyTuesdayBurn } from "./episodes/ep31/chapters/Ep31Ch04EmptyTuesdayBurn";
import { Ep31Ch05BarFloorDiorama } from "./episodes/ep31/chapters/Ep31Ch05BarFloorDiorama";
import { Ep31Ch06QuotaAndLiabilityTrap } from "./episodes/ep31/chapters/Ep31Ch06QuotaAndLiabilityTrap";
import { Ep31Ch07WhoActuallySurvives } from "./episodes/ep31/chapters/Ep31Ch07WhoActuallySurvives";
import { EP31_CHAPTER_COMP_IDS, getEp31Chapter } from "./episodes/ep31/chapters/chapterHelpers";
import { Ep31Short1Vertical } from "./episodes/ep31/verticals/Ep31Short1Vertical";
import { Ep31Short2Vertical } from "./episodes/ep31/verticals/Ep31Short2Vertical";
import { EP31_VERTICAL_COMP_IDS, getEp31Vertical } from "./episodes/ep31/verticals/verticalHelpers";
import { Ep32ThumbA } from "./episodes/ep32/Ep32Thumbnails";
import { Ep32Ch01DoughParadoxHook } from "./episodes/ep32/chapters/Ep32Ch01DoughParadoxHook";
import { Ep32Ch02OriginOfTheCommissary } from "./episodes/ep32/chapters/Ep32Ch02OriginOfTheCommissary";
import { Ep32Ch03RevenueMixVsProfit } from "./episodes/ep32/chapters/Ep32Ch03RevenueMixVsProfit";
import { Ep32Ch04FiftyFiftyRebateTrap } from "./episodes/ep32/chapters/Ep32Ch04FiftyFiftyRebateTrap";
import { Ep32Ch05DoughCommissaryDiorama } from "./episodes/ep32/chapters/Ep32Ch05DoughCommissaryDiorama";
import { Ep32Ch06PizzaWarsPeerAudit } from "./episodes/ep32/chapters/Ep32Ch06PizzaWarsPeerAudit";
import { Ep32Ch07LogisticsEmpireTakeaway } from "./episodes/ep32/chapters/Ep32Ch07LogisticsEmpireTakeaway";
import { EP32_CHAPTER_COMP_IDS, getEp32Chapter } from "./episodes/ep32/chapters/chapterHelpers";
import { Ep32Short1Vertical } from "./episodes/ep32/verticals/Ep32Short1Vertical";
import { Ep32Short2Vertical } from "./episodes/ep32/verticals/Ep32Short2Vertical";
import { EP32_VERTICAL_COMP_IDS, getEp32Vertical } from "./episodes/ep32/verticals/verticalHelpers";
import { Ep33ThumbA } from "./episodes/ep33/Ep33Thumbnails";
import { Ep33Ch01CurbDropParadoxHook } from "./episodes/ep33/chapters/Ep33Ch01CurbDropParadoxHook";
import { Ep33Ch02RejectedNobelPaper } from "./episodes/ep33/chapters/Ep33Ch02RejectedNobelPaper";
import { Ep33Ch03AkerlofUnravelingMath } from "./episodes/ep33/chapters/Ep33Ch03AkerlofUnravelingMath";
import { Ep33Ch04EmpiricalDepreciationCurve } from "./episodes/ep33/chapters/Ep33Ch04EmpiricalDepreciationCurve";
import { Ep33Ch05RealWorldAutoTests } from "./episodes/ep33/chapters/Ep33Ch05RealWorldAutoTests";
import { Ep33Ch06CounteractingInstitutions } from "./episodes/ep33/chapters/Ep33Ch06CounteractingInstitutions";
import { Ep33Ch07BeyondTheCarLot } from "./episodes/ep33/chapters/Ep33Ch07BeyondTheCarLot";
import { EP33_CHAPTER_COMP_IDS, getEp33Chapter } from "./episodes/ep33/chapters/chapterHelpers";
import { Ep33Short1Vertical } from "./episodes/ep33/verticals/Ep33Short1Vertical";
import { Ep33Short2Vertical } from "./episodes/ep33/verticals/Ep33Short2Vertical";
import { EP33_VERTICAL_COMP_IDS, getEp33Vertical } from "./episodes/ep33/verticals/verticalHelpers";
import { Ep34ThumbA } from "./episodes/ep34/Ep34Thumbnails";
import { Ep34Ch01TwelveDollarBuffetHook } from "./episodes/ep34/chapters/Ep34Ch01TwelveDollarBuffetHook";
import { Ep34Ch02CrossSubsidyAndGyms } from "./episodes/ep34/chapters/Ep34Ch02CrossSubsidyAndGyms";
import { Ep34Ch03AdverseSelectionSpiral } from "./episodes/ep34/chapters/Ep34Ch03AdverseSelectionSpiral";
import { Ep34Ch04BeefEggsWageSqueeze } from "./episodes/ep34/chapters/Ep34Ch04BeefEggsWageSqueeze";
import { Ep34Ch05SteamTableWasteTrap } from "./episodes/ep34/chapters/Ep34Ch05SteamTableWasteTrap";
import { Ep34Ch06GreatBuffetExtinction } from "./episodes/ep34/chapters/Ep34Ch06GreatBuffetExtinction";
import { Ep34Ch07HowSurvivorsRewriteMath } from "./episodes/ep34/chapters/Ep34Ch07HowSurvivorsRewriteMath";
import { EP34_CHAPTER_COMP_IDS, getEp34Chapter } from "./episodes/ep34/chapters/chapterHelpers";
import { Ep34Short1Vertical } from "./episodes/ep34/verticals/Ep34Short1Vertical";
import { Ep34Short2Vertical } from "./episodes/ep34/verticals/Ep34Short2Vertical";
import { EP34_VERTICAL_COMP_IDS, getEp34Vertical } from "./episodes/ep34/verticals/verticalHelpers";
import { Ep35ThumbA } from "./episodes/ep35/Ep35Thumbnails";
import { Ep35Ch01EmptyTreadmillHook } from "./episodes/ep35/chapters/Ep35Ch01EmptyTreadmillHook";
import { Ep35Ch02OversoldFloorMath } from "./episodes/ep35/chapters/Ep35Ch02OversoldFloorMath";
import { Ep35Ch03PayingNotToGo } from "./episodes/ep35/chapters/Ep35Ch03PayingNotToGo";
import { Ep35Ch04AchAndFranchiseToll } from "./episodes/ep35/chapters/Ep35Ch04AchAndFranchiseToll";
import { Ep35Ch05EquipmentRefreshMachine } from "./episodes/ep35/chapters/Ep35Ch05EquipmentRefreshMachine";
import { Ep35Ch06LuxuryVsSecuritizedDebt } from "./episodes/ep35/chapters/Ep35Ch06LuxuryVsSecuritizedDebt";
import { Ep35Ch07ClickToCancelAndHorizon } from "./episodes/ep35/chapters/Ep35Ch07ClickToCancelAndHorizon";
import { EP35_CHAPTER_COMP_IDS, getEp35Chapter } from "./episodes/ep35/chapters/chapterHelpers";
import { Ep35Short1Vertical } from "./episodes/ep35/verticals/Ep35Short1Vertical";
import { Ep35Short2Vertical } from "./episodes/ep35/verticals/Ep35Short2Vertical";
import { EP35_VERTICAL_COMP_IDS, getEp35Vertical } from "./episodes/ep35/verticals/verticalHelpers";
import { Ep36ThumbA } from "./episodes/ep36/Ep36Thumbnails";
import { Ep36Ch01 } from "./episodes/ep36/chapters/Ep36Ch01";
import { Ep36Ch02 } from "./episodes/ep36/chapters/Ep36Ch02";
import { Ep36Ch03 } from "./episodes/ep36/chapters/Ep36Ch03";
import { Ep36Ch04 } from "./episodes/ep36/chapters/Ep36Ch04";
import { Ep36Ch05 } from "./episodes/ep36/chapters/Ep36Ch05";
import { Ep36Ch06 } from "./episodes/ep36/chapters/Ep36Ch06";
import { Ep36Ch07 } from "./episodes/ep36/chapters/Ep36Ch07";
import { EP36_CHAPTER_COMP_IDS, getEp36Chapter } from "./episodes/ep36/chapters/chapterHelpers";
import { Ep36Short1Vertical } from "./episodes/ep36/verticals/Ep36Short1Vertical";
import { Ep36Short2Vertical } from "./episodes/ep36/verticals/Ep36Short2Vertical";
import { EP36_VERTICAL_COMP_IDS, getEp36Vertical } from "./episodes/ep36/verticals/verticalHelpers";
import { Ep37ThumbA } from "./episodes/ep37/Ep37Thumbnails";
import { Ep37Ch01 } from "./episodes/ep37/chapters/Ep37Ch01";
import { Ep37Ch02 } from "./episodes/ep37/chapters/Ep37Ch02";
import { Ep37Ch03 } from "./episodes/ep37/chapters/Ep37Ch03";
import { Ep37Ch04 } from "./episodes/ep37/chapters/Ep37Ch04";
import { Ep37Ch05 } from "./episodes/ep37/chapters/Ep37Ch05";
import { Ep37Ch06 } from "./episodes/ep37/chapters/Ep37Ch06";
import { Ep37Ch07 } from "./episodes/ep37/chapters/Ep37Ch07";
import { EP37_CHAPTER_COMP_IDS, getEp37Chapter } from "./episodes/ep37/chapters/chapterHelpers";
import { Ep37Short1Vertical } from "./episodes/ep37/verticals/Ep37Short1Vertical";
import { Ep37Short2Vertical } from "./episodes/ep37/verticals/Ep37Short2Vertical";
import { EP37_VERTICAL_COMP_IDS, getEp37Vertical } from "./episodes/ep37/verticals/verticalHelpers";
import { Ep38ThumbA } from "./episodes/ep38/Ep38Thumbnails";
import { Ep38Ch01 } from "./episodes/ep38/chapters/Ep38Ch01";
import { Ep38Ch02 } from "./episodes/ep38/chapters/Ep38Ch02";
import { Ep38Ch03 } from "./episodes/ep38/chapters/Ep38Ch03";
import { Ep38Ch04 } from "./episodes/ep38/chapters/Ep38Ch04";
import { Ep38Ch05 } from "./episodes/ep38/chapters/Ep38Ch05";
import { Ep38Ch06 } from "./episodes/ep38/chapters/Ep38Ch06";
import { Ep38Ch07 } from "./episodes/ep38/chapters/Ep38Ch07";
import { EP38_CHAPTER_COMP_IDS, getEp38Chapter } from "./episodes/ep38/chapters/chapterHelpers";
import { Ep38Short1Vertical } from "./episodes/ep38/verticals/Ep38Short1Vertical";
import { Ep38Short2Vertical } from "./episodes/ep38/verticals/Ep38Short2Vertical";
import { EP38_VERTICAL_COMP_IDS, getEp38Vertical } from "./episodes/ep38/verticals/verticalHelpers";
import { Ep39ThumbA } from "./episodes/ep39/Ep39Thumbnails";
import { Ep39Ch01 } from "./episodes/ep39/chapters/Ep39Ch01";
import { Ep39Ch02 } from "./episodes/ep39/chapters/Ep39Ch02";
import { Ep39Ch03 } from "./episodes/ep39/chapters/Ep39Ch03";
import { Ep39Ch04 } from "./episodes/ep39/chapters/Ep39Ch04";
import { Ep39Ch05 } from "./episodes/ep39/chapters/Ep39Ch05";
import { Ep39Ch06 } from "./episodes/ep39/chapters/Ep39Ch06";
import { Ep39Ch07 } from "./episodes/ep39/chapters/Ep39Ch07";
import { EP39_CHAPTER_COMP_IDS, getEp39Chapter } from "./episodes/ep39/chapters/chapterHelpers";
import { Ep39Short1Vertical } from "./episodes/ep39/verticals/Ep39Short1Vertical";
import { Ep39Short2Vertical } from "./episodes/ep39/verticals/Ep39Short2Vertical";
import { EP39_VERTICAL_COMP_IDS, getEp39Vertical } from "./episodes/ep39/verticals/verticalHelpers";
import { Ep40ThumbA } from "./episodes/ep40/Ep40Thumbnails";
import { Ep40Ch01 } from "./episodes/ep40/chapters/Ep40Ch01";
import { Ep40Ch02 } from "./episodes/ep40/chapters/Ep40Ch02";
import { Ep40Ch03 } from "./episodes/ep40/chapters/Ep40Ch03";
import { Ep40Ch04 } from "./episodes/ep40/chapters/Ep40Ch04";
import { Ep40Ch05 } from "./episodes/ep40/chapters/Ep40Ch05";
import { Ep40Ch06 } from "./episodes/ep40/chapters/Ep40Ch06";
import { Ep40Ch07 } from "./episodes/ep40/chapters/Ep40Ch07";
import { EP40_CHAPTER_COMP_IDS, getEp40Chapter } from "./episodes/ep40/chapters/chapterHelpers";
import { Ep40Short1Vertical } from "./episodes/ep40/verticals/Ep40Short1Vertical";
import { Ep40Short2Vertical } from "./episodes/ep40/verticals/Ep40Short2Vertical";
import { EP40_VERTICAL_COMP_IDS, getEp40Vertical } from "./episodes/ep40/verticals/verticalHelpers";
import { Ep41ThumbA } from "./episodes/ep41/Ep41Thumbnails";
import { Ep41Ch01 } from "./episodes/ep41/chapters/Ep41Ch01";
import { Ep41Ch02 } from "./episodes/ep41/chapters/Ep41Ch02";
import { Ep41Ch03 } from "./episodes/ep41/chapters/Ep41Ch03";
import { Ep41Ch04 } from "./episodes/ep41/chapters/Ep41Ch04";
import { Ep41Ch05 } from "./episodes/ep41/chapters/Ep41Ch05";
import { Ep41Ch06 } from "./episodes/ep41/chapters/Ep41Ch06";
import { Ep41Ch07 } from "./episodes/ep41/chapters/Ep41Ch07";
import { EP41_CHAPTER_COMP_IDS, getEp41Chapter } from "./episodes/ep41/chapters/chapterHelpers";
import { Ep41Short1Vertical } from "./episodes/ep41/verticals/Ep41Short1Vertical";
import { Ep41Short2Vertical } from "./episodes/ep41/verticals/Ep41Short2Vertical";
import { EP41_VERTICAL_COMP_IDS, getEp41Vertical } from "./episodes/ep41/verticals/verticalHelpers";
import { Ep42ThumbA } from "./episodes/ep42/Ep42Thumbnails";
import { Ep42Ch01 } from "./episodes/ep42/chapters/Ep42Ch01";
import { Ep42Ch02 } from "./episodes/ep42/chapters/Ep42Ch02";
import { Ep42Ch03 } from "./episodes/ep42/chapters/Ep42Ch03";
import { Ep42Ch04 } from "./episodes/ep42/chapters/Ep42Ch04";
import { Ep42Ch05 } from "./episodes/ep42/chapters/Ep42Ch05";
import { Ep42Ch06 } from "./episodes/ep42/chapters/Ep42Ch06";
import { Ep42Ch07 } from "./episodes/ep42/chapters/Ep42Ch07";
import { EP42_CHAPTER_COMP_IDS, getEp42Chapter } from "./episodes/ep42/chapters/chapterHelpers";
import { Ep42Short1Vertical } from "./episodes/ep42/verticals/Ep42Short1Vertical";
import { Ep42Short2Vertical } from "./episodes/ep42/verticals/Ep42Short2Vertical";
import { EP42_VERTICAL_COMP_IDS, getEp42Vertical } from "./episodes/ep42/verticals/verticalHelpers";
import { Ep43ThumbA } from "./episodes/ep43/Ep43Thumbnails";
import { Ep43Ch01 } from "./episodes/ep43/chapters/Ep43Ch01";
import { Ep43Ch02 } from "./episodes/ep43/chapters/Ep43Ch02";
import { Ep43Ch03 } from "./episodes/ep43/chapters/Ep43Ch03";
import { Ep43Ch04 } from "./episodes/ep43/chapters/Ep43Ch04";
import { Ep43Ch05 } from "./episodes/ep43/chapters/Ep43Ch05";
import { Ep43Ch06 } from "./episodes/ep43/chapters/Ep43Ch06";
import { Ep43Ch07 } from "./episodes/ep43/chapters/Ep43Ch07";
import { EP43_CHAPTER_COMP_IDS, getEp43Chapter } from "./episodes/ep43/chapters/chapterHelpers";
import { Ep43Short1Vertical } from "./episodes/ep43/verticals/Ep43Short1Vertical";
import { Ep43Short2Vertical } from "./episodes/ep43/verticals/Ep43Short2Vertical";
import { EP43_VERTICAL_COMP_IDS, getEp43Vertical } from "./episodes/ep43/verticals/verticalHelpers";
import { Ep44ThumbA } from "./episodes/ep44/Ep44Thumbnails";
import { Ep44Ch01 } from "./episodes/ep44/chapters/Ep44Ch01";
import { Ep44Ch02 } from "./episodes/ep44/chapters/Ep44Ch02";
import { Ep44Ch03 } from "./episodes/ep44/chapters/Ep44Ch03";
import { Ep44Ch04 } from "./episodes/ep44/chapters/Ep44Ch04";
import { Ep44Ch05 } from "./episodes/ep44/chapters/Ep44Ch05";
import { Ep44Ch06 } from "./episodes/ep44/chapters/Ep44Ch06";
import { Ep44Ch07 } from "./episodes/ep44/chapters/Ep44Ch07";
import { EP44_CHAPTER_COMP_IDS, getEp44Chapter } from "./episodes/ep44/chapters/chapterHelpers";
import { Ep44Short1Vertical } from "./episodes/ep44/verticals/Ep44Short1Vertical";
import { Ep44Short2Vertical } from "./episodes/ep44/verticals/Ep44Short2Vertical";
import { EP44_VERTICAL_COMP_IDS, getEp44Vertical } from "./episodes/ep44/verticals/verticalHelpers";

const EP01_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep01Ch01ColdOpen },
  { id: "ch02", comp: Ep01Ch02AntiRetailer },
  { id: "ch03", comp: Ep01Ch03LossLeaders },
  { id: "ch04", comp: Ep01Ch04Form10K },
  { id: "ch05", comp: Ep01Ch05ExecutiveFlywheel },
  { id: "ch06", comp: Ep01Ch06CashFloat },
  { id: "ch07", comp: Ep01Ch07Verdict },
];

const EP01_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep01Teaser1Vertical },
  { id: "short1", comp: Ep01Short1Vertical },
  { id: "short2", comp: Ep01Short2Vertical },
];

const EP02_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep02Ch01ColdOpen },
  { id: "ch02", comp: Ep02Ch02DataCenter },
  { id: "ch03", comp: Ep02Ch03Fabless },
  { id: "ch04", comp: Ep02Ch04Form10K },
  { id: "ch05", comp: Ep02Ch05BankLoop },
  { id: "ch06", comp: Ep02Ch06SupplyRisk },
  { id: "ch07", comp: Ep02Ch07Verdict },
];

const EP02_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep02Teaser1Vertical },
  { id: "short1", comp: Ep02Short1Vertical },
  { id: "short2", comp: Ep02Short2Vertical },
];

const EP03_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep03Ch01ColdOpen },
  { id: "ch02", comp: Ep03Ch02FlyingMath },
  { id: "ch03", comp: Ep03Ch03AmexMachine },
  { id: "ch04", comp: Ep03Ch04FloatVault },
  { id: "ch05", comp: Ep03Ch05Collateralized },
  { id: "ch06", comp: Ep03Ch06Crackdown2026 },
  { id: "ch07", comp: Ep03Ch07Verdict },
];

const EP03_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep03Teaser1Vertical },
  { id: "short1", comp: Ep03Short1Vertical },
  { id: "short2", comp: Ep03Short2Vertical },
];

const EP04_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep04Ch01ColdOpen },
  { id: "ch02", comp: Ep04Ch02WalmartFlip },
  { id: "ch03", comp: Ep04Ch03AdTollbooth },
  { id: "ch04", comp: Ep04Ch04SellerSqueeze },
  { id: "ch05", comp: Ep04Ch05CashFloat },
  { id: "ch06", comp: Ep04Ch06AwsCapexBet },
  { id: "ch07", comp: Ep04Ch07Verdict },
];

const EP04_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep04Teaser1Vertical },
  { id: "short1", comp: Ep04Short1Vertical },
  { id: "short2", comp: Ep04Short2Vertical },
];

const EP05_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep05Ch01ColdOpen },
  { id: "ch02", comp: Ep05Ch02ConcertTrap },
  { id: "ch03", comp: Ep05Ch03FeeSplit },
  { id: "ch04", comp: Ep05Ch04SponsorshipGold },
  { id: "ch05", comp: Ep05Ch05FloatBank },
  { id: "ch06", comp: Ep05Ch06Antitrust2026 },
  { id: "ch07", comp: Ep05Ch07Verdict },
];

const EP05_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep05Teaser1Vertical },
  { id: "short1", comp: Ep05Short1Vertical },
  { id: "short2", comp: Ep05Short2Vertical },
];

const EP06_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep06Ch01ColdOpen },
  { id: "ch02", comp: Ep06Ch02MozartTrap },
  { id: "ch03", comp: Ep06Ch03WageLink },
  { id: "ch04", comp: Ep06Ch04ChartOfCentury },
  { id: "ch05", comp: Ep06Ch05FactoryVsChair3D },
  { id: "ch06", comp: Ep06Ch06ThePlotTwist },
  { id: "ch07", comp: Ep06Ch07VerdictAndAI },
];

const EP06_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep06Teaser1Vertical },
  { id: "short1", comp: Ep06Short1Vertical },
  { id: "short2", comp: Ep06Short2Vertical },
];

const EP07_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep07Ch01ColdOpen },
  { id: "ch02", comp: Ep07Ch02TheBankLockout },
  { id: "ch03", comp: Ep07Ch03PubsAsClearinghouses },
  { id: "ch04", comp: Ep07Ch04EndorsedChequeMoney },
  { id: "ch05", comp: Ep07Ch05VaultVsPub3D },
  { id: "ch06", comp: Ep07Ch06HiddenCracks },
  { id: "ch07", comp: Ep07Ch07WhatMoneyReallyIs },
];

const EP07_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep07Teaser1Vertical },
  { id: "short1", comp: Ep07Short1Vertical },
  { id: "short2", comp: Ep07Short2Vertical },
];

const EP08_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep08Ch01ColdOpen },
  { id: "ch02", comp: Ep08Ch02PaperProfitMirage },
  { id: "ch03", comp: Ep08Ch03The200BillionFurnace },
  { id: "ch04", comp: Ep08Ch04BorrowingInSevenCurrencies },
  { id: "ch05", comp: Ep08Ch05WaymoCutLoose3D },
  { id: "ch06", comp: Ep08Ch06The561BillionBet },
  { id: "ch07", comp: Ep08Ch07EndOfAssetLight },
];

const EP08_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep08Teaser1Vertical },
  { id: "short1", comp: Ep08Short1Vertical },
  { id: "short2", comp: Ep08Short2Vertical },
];

const EP09_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep09Ch01ColdOpen },
  { id: "ch02", comp: Ep09Ch02PinFactoryScale },
  { id: "ch03", comp: Ep09Ch03JointStockCanals },
  { id: "ch04", comp: Ep09Ch04TraderVsSovereign },
  { id: "ch05", comp: Ep09Ch05MarketplaceToll3D },
  { id: "ch06", comp: Ep09Ch06CounterArgument },
  { id: "ch07", comp: Ep09Ch07SmithCEODecree },
];

const EP09_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep09Teaser1Vertical },
  { id: "short1", comp: Ep09Short1Vertical },
  { id: "short2", comp: Ep09Short2Vertical },
];

const EP10_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep10Ch01ColdOpen },
  { id: "ch02", comp: Ep10Ch02WhyMoneyFreezes },
  { id: "ch03", comp: Ep10Ch03MiracleOfWorgl },
  { id: "ch04", comp: Ep10Ch04NineTimesFaster },
  { id: "ch05", comp: Ep10Ch05VelocityMachine3D },
  { id: "ch06", comp: Ep10Ch06ModernGhosts },
  { id: "ch07", comp: Ep10Ch07TwoJobsVerdict },
];

const EP10_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep10Teaser1Vertical },
  { id: "short1", comp: Ep10Short1Vertical },
  { id: "short2", comp: Ep10Short2Vertical },
];

const EP11_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep11Ch01ColdOpen },
  { id: "ch02", comp: Ep11Ch02The1993Split },
  { id: "ch03", comp: Ep11Ch03The19BillionDecoy },
  { id: "ch04", comp: Ep11Ch04Why37Brands },
  { id: "ch05", comp: Ep11Ch05AssetLightMachine3D },
  { id: "ch06", comp: Ep11Ch06NegativeEquityPeerAudit },
  { id: "ch07", comp: Ep11Ch07TheFlagVerdict },
];

const EP11_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep11Teaser1Vertical },
  { id: "short1", comp: Ep11Short1Vertical },
  { id: "short2", comp: Ep11Short2Vertical },
];

const EP12_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep12Ch01ColdOpen },
  { id: "ch02", comp: Ep12Ch02TheEscalationTrap },
  { id: "ch03", comp: Ep12Ch03ClassroomToPennyAuctions },
  { id: "ch04", comp: Ep12Ch04SpectrumBiddingWars },
  { id: "ch05", comp: Ep12Ch05DollarTrapMachine3D },
  { id: "ch06", comp: Ep12Ch06TheMathExit },
  { id: "ch07", comp: Ep12Ch07TheVerdict },
];

const EP12_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep12Teaser1Vertical },
  { id: "short1", comp: Ep12Short1Vertical },
  { id: "short2", comp: Ep12Short2Vertical },
];

const EP13_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep13Ch01ColdOpen },
  { id: "ch02", comp: Ep13Ch02SixFailedPlans },
  { id: "ch03", comp: Ep13Ch03TheFiscalTrap },
  { id: "ch04", comp: Ep13Ch04TheVirtualCurrency },
  { id: "ch05", comp: Ep13Ch05TheDualClock3D },
  { id: "ch06", comp: Ep13Ch06JulyFirstCliff },
  { id: "ch07", comp: Ep13Ch07TheHiddenBill },
];

const EP13_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "teaser1", comp: Ep13Teaser1Vertical },
  { id: "short1", comp: Ep13Short1Vertical },
  { id: "short2", comp: Ep13Short2Vertical },
];

const EP14_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep14Ch01ColdOpen },
  { id: "ch02", comp: Ep14Ch02TheThirtyDollarSplit },
  { id: "ch03", comp: Ep14Ch03TheCaptiveInsuranceVault },
  { id: "ch04", comp: Ep14Ch04TheFiveBillionTaxIllusion },
  { id: "ch05", comp: Ep14Ch05TheFloatEngine3D },
  { id: "ch06", comp: Ep14Ch06UberOneVsRivals },
  { id: "ch07", comp: Ep14Ch07TheRobotaxiParadox },
];

const EP14_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep14Short1Vertical },
  { id: "short2", comp: Ep14Short2Vertical },
];

const EP15_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep15Ch01ColdOpen },
  { id: "ch02", comp: Ep15Ch02The1945CigaretteStandard },
  { id: "ch03", comp: Ep15Ch03TheTrayCutAndNineXBoard },
  { id: "ch04", comp: Ep15Ch04TheFourHourNoodle },
  { id: "ch05", comp: Ep15Ch05TheClosedLoopMint3D },
  { id: "ch06", comp: Ep15Ch06The46StateMarkupAudit },
  { id: "ch07", comp: Ep15Ch07WhatSoupTeachesAboutMoney },
];

const EP15_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep15Short1Vertical },
  { id: "short2", comp: Ep15Short2Vertical },
];

const EP16_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep16Ch01ColdOpen },
  { id: "ch02", comp: Ep16Ch02The1929BeachTrap },
  { id: "ch03", comp: Ep16Ch03The1979PlotTwist },
  { id: "ch04", comp: Ep16Ch04WhyStoresStillCluster },
  { id: "ch05", comp: Ep16Ch05TheCornerTrap3D },
  { id: "ch06", comp: Ep16Ch06ThePharmacyReckoning },
  { id: "ch07", comp: Ep16Ch07BeyondTheStreetCorner },
];

const EP16_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep16Short1Vertical },
  { id: "short2", comp: Ep16Short2Vertical },
];

const EP17_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep17Ch01ColdOpen },
  { id: "ch02", comp: Ep17Ch02TheHardwareBait },
  { id: "ch03", comp: Ep17Ch03TheFiveBillionTollbooth },
  { id: "ch04", comp: Ep17Ch04ChoiceArchitectureAndWages },
  { id: "ch05", comp: Ep17Ch05TheCountertopSiphon3D },
  { id: "ch06", comp: Ep17Ch06ToastCapitalAndPeers },
  { id: "ch07", comp: Ep17Ch07TheCountertopVerdict },
];

const EP17_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep17Short1Vertical },
  { id: "short2", comp: Ep17Short2Vertical },
];

const EP18_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep18Ch01ColdOpen },
  { id: "ch02", comp: Ep18Ch02MaterialVsPositional },
  { id: "ch03", comp: Ep18Ch03RationingByWaiting },
  { id: "ch04", comp: Ep18Ch04LotteriesAndShadowMarkets },
  { id: "ch05", comp: Ep18Ch05PositionalBottleneck3D },
  { id: "ch06", comp: Ep18Ch06GeorgistDividendSolution },
  { id: "ch07", comp: Ep18Ch07WhatMoneyActuallyIs },
];

const EP18_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep18Short1Vertical },
  { id: "short2", comp: Ep18Short2Vertical },
];

const EP19_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep19Ch01ColdOpen },
  { id: "ch02", comp: Ep19Ch02NetworkInertia },
  { id: "ch03", comp: Ep19Ch03CommodityFloor },
  { id: "ch04", comp: Ep19Ch04MobileDollarLeap },
  { id: "ch05", comp: Ep19Ch05StatelessVault3D },
  { id: "ch06", comp: Ep19Ch06PaperDecay2026 },
  { id: "ch07", comp: Ep19Ch07WhatBacksMoney },
];

const EP19_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep19Short1Vertical },
  { id: "short2", comp: Ep19Short2Vertical },
];

const EP20_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep20Ch01ColdOpen },
  { id: "ch02", comp: Ep20Ch02EightIsGreat },
  { id: "ch03", comp: Ep20Ch03BalanceSheetCage },
  { id: "ch04", comp: Ep20Ch04ForegoneCompounding },
  { id: "ch05", comp: Ep20Ch05CapVault3D },
  { id: "ch06", comp: Ep20Ch06RegionalSpillover },
  { id: "ch07", comp: Ep20Ch07Unshackled2026 },
];

const EP20_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep20Short1Vertical },
  { id: "short2", comp: Ep20Short2Vertical },
];

const EP21_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep21Ch01ColdOpen },
  { id: "ch02", comp: Ep21Ch02RepugnantMarket },
  { id: "ch03", comp: Ep21Ch03MatchingEngine },
  { id: "ch04", comp: Ep21Ch04DominoChains },
  { id: "ch05", comp: Ep21Ch05SwapChain3D },
  { id: "ch06", comp: Ep21Ch06HiddenFrictions },
  { id: "ch07", comp: Ep21Ch07PriceFreeMarkets },
];

const EP21_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep21Short1Vertical },
  { id: "short2", comp: Ep21Short2Vertical },
];

const EP22_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep22Ch01ColdOpen },
  { id: "ch02", comp: Ep22Ch02BeckerParadox },
  { id: "ch03", comp: Ep22Ch03AllocationLedger },
  { id: "ch04", comp: Ep22Ch04FoundationMoat },
  { id: "ch05", comp: Ep22Ch05BoutiqueVault3D },
  { id: "ch06", comp: Ep22Ch06BulleContradiction },
  { id: "ch07", comp: Ep22Ch07GlobalBlueprint },
];

const EP22_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep22Short1Vertical },
  { id: "short2", comp: Ep22Short2Vertical },
];

const EP23_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep23Ch01ColdOpen },
  { id: "ch02", comp: Ep23Ch02MarginChasm },
  { id: "ch03", comp: Ep23Ch03LeaseStack },
  { id: "ch04", comp: Ep23Ch04LandMythBust },
  { id: "ch05", comp: Ep23Ch05CornerVault3D },
  { id: "ch06", comp: Ep23Ch06DebtAndRisk },
  { id: "ch07", comp: Ep23Ch07GlobalTakeaway },
];

const EP23_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep23Short1Vertical },
  { id: "short2", comp: Ep23Short2Vertical },
];

const EP24_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep24Ch01ColdOpen },
  { id: "ch02", comp: Ep24Ch02DeliveryTrap },
  { id: "ch03", comp: Ep24Ch03ShortReversal },
  { id: "ch04", comp: Ep24Ch04CongressAndCourt },
  { id: "ch05", comp: Ep24Ch05VaultDiorama3D },
  { id: "ch06", comp: Ep24Ch06VolatilityParadox },
  { id: "ch07", comp: Ep24Ch07ModernLegacy },
];

const EP24_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep24Short1Vertical },
  { id: "short2", comp: Ep24Short2Vertical },
];

const EP25_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep25Ch01ColdOpen },
  { id: "ch02", comp: Ep25Ch02TollMath },
  { id: "ch03", comp: Ep25Ch03Accident1995 },
  { id: "ch04", comp: Ep25Ch04DomainLottery },
  { id: "ch05", comp: Ep25Ch05IslandDiorama },
  { id: "ch06", comp: Ep25Ch06RenewalCliff },
  { id: "ch07", comp: Ep25Ch07DigitalNorway },
];

const EP25_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep25Short1Vertical },
  { id: "short2", comp: Ep25Short2Vertical },
];

const EP26_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep26Ch01BalanceSheetHook },
  { id: "ch02", comp: Ep26Ch02FloatOrigins },
  { id: "ch03", comp: Ep26Ch03ZeroPercentMath },
  { id: "ch04", comp: Ep26Ch04BreakageEngine },
  { id: "ch05", comp: Ep26Ch05VaultLoop3D },
  { id: "ch06", comp: Ep26Ch06PeerComparison },
  { id: "ch07", comp: Ep26Ch07LimitsAndReality },
];

const EP26_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep26Short1Vertical },
  { id: "short2", comp: Ep26Short2Vertical },
];

const EP27_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep27Ch01PriceParadoxHook },
  { id: "ch02", comp: Ep27Ch02HarborGangMap },
  { id: "ch03", comp: Ep27Ch03RopeCuttingLadder },
  { id: "ch04", comp: Ep27Ch04TailNotchRulebook },
  { id: "ch05", comp: Ep27Ch05Commons3DStage },
  { id: "ch06", comp: Ep27Ch06CodCounterfactual },
  { id: "ch07", comp: Ep27Ch07WarmingStressTest },
];

const EP27_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep27Short1Vertical },
  { id: "short2", comp: Ep27Short2Vertical },
];

const EP28_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep28Ch01ShrinkParadoxHook },
  { id: "ch02", comp: Ep28Ch02PayrollSpreadsheetDream },
  { id: "ch03", comp: Ep28Ch03TheMarginTrap },
  { id: "ch04", comp: Ep28Ch04TheBananaTrickAndErrors },
  { id: "ch05", comp: Ep28Ch05KioskLeakage3D },
  { id: "ch06", comp: Ep28Ch06TheGreatRetailRetreat },
  { id: "ch07", comp: Ep28Ch07ExpressKiosksAndAIVision },
];

const EP28_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep28Short1Vertical },
  { id: "short2", comp: Ep28Short2Vertical },
];

const EP29_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep29Ch01TollBoothHook },
  { id: "ch02", comp: Ep29Ch02FresnoChaosOrigin },
  { id: "ch03", comp: Ep29Ch03TheTollMath },
  { id: "ch04", comp: Ep29Ch04ZeroRiskMachine },
  { id: "ch05", comp: Ep29Ch05TollBridge3D },
  { id: "ch06", comp: Ep29Ch06RegulationThreat },
  { id: "ch07", comp: Ep29Ch07TollBoothTakeaway },
];

const EP29_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep29Short1Vertical },
  { id: "short2", comp: Ep29Short2Vertical },
];

const EP30_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep30Ch01HiddenCityHook },
  { id: "ch02", comp: Ep30Ch02DeregulationOrigin },
  { id: "ch03", comp: Ep30Ch03FortressHubMath },
  { id: "ch04", comp: Ep30Ch04YieldManagementEngine },
  { id: "ch05", comp: Ep30Ch05HubSpokeRunway3D },
  { id: "ch06", comp: Ep30Ch06SkiplaggedLawsuits },
  { id: "ch07", comp: Ep30Ch07CrossSubsidyTrap },
];

const EP30_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep30Short1Vertical },
  { id: "short2", comp: Ep30Short2Vertical },
];

const EP31_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep31Ch01MarkupParadoxHook },
  { id: "ch02", comp: Ep31Ch02PourCostIllusion },
  { id: "ch03", comp: Ep31Ch03PrimeCostSqueeze },
  { id: "ch04", comp: Ep31Ch04EmptyTuesdayBurn },
  { id: "ch05", comp: Ep31Ch05BarFloorDiorama },
  { id: "ch06", comp: Ep31Ch06QuotaAndLiabilityTrap },
  { id: "ch07", comp: Ep31Ch07WhoActuallySurvives },
];

const EP31_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep31Short1Vertical },
  { id: "short2", comp: Ep31Short2Vertical },
];

const EP32_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep32Ch01DoughParadoxHook },
  { id: "ch02", comp: Ep32Ch02OriginOfTheCommissary },
  { id: "ch03", comp: Ep32Ch03RevenueMixVsProfit },
  { id: "ch04", comp: Ep32Ch04FiftyFiftyRebateTrap },
  { id: "ch05", comp: Ep32Ch05DoughCommissaryDiorama },
  { id: "ch06", comp: Ep32Ch06PizzaWarsPeerAudit },
  { id: "ch07", comp: Ep32Ch07LogisticsEmpireTakeaway },
];

const EP32_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep32Short1Vertical },
  { id: "short2", comp: Ep32Short2Vertical },
];

const EP33_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep33Ch01CurbDropParadoxHook },
  { id: "ch02", comp: Ep33Ch02RejectedNobelPaper },
  { id: "ch03", comp: Ep33Ch03AkerlofUnravelingMath },
  { id: "ch04", comp: Ep33Ch04EmpiricalDepreciationCurve },
  { id: "ch05", comp: Ep33Ch05RealWorldAutoTests },
  { id: "ch06", comp: Ep33Ch06CounteractingInstitutions },
  { id: "ch07", comp: Ep33Ch07BeyondTheCarLot },
];

const EP33_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep33Short1Vertical },
  { id: "short2", comp: Ep33Short2Vertical },
];

const EP34_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep34Ch01TwelveDollarBuffetHook },
  { id: "ch02", comp: Ep34Ch02CrossSubsidyAndGyms },
  { id: "ch03", comp: Ep34Ch03AdverseSelectionSpiral },
  { id: "ch04", comp: Ep34Ch04BeefEggsWageSqueeze },
  { id: "ch05", comp: Ep34Ch05SteamTableWasteTrap },
  { id: "ch06", comp: Ep34Ch06GreatBuffetExtinction },
  { id: "ch07", comp: Ep34Ch07HowSurvivorsRewriteMath },
];

const EP34_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep34Short1Vertical },
  { id: "short2", comp: Ep34Short2Vertical },
];

const EP35_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep35Ch01EmptyTreadmillHook },
  { id: "ch02", comp: Ep35Ch02OversoldFloorMath },
  { id: "ch03", comp: Ep35Ch03PayingNotToGo },
  { id: "ch04", comp: Ep35Ch04AchAndFranchiseToll },
  { id: "ch05", comp: Ep35Ch05EquipmentRefreshMachine },
  { id: "ch06", comp: Ep35Ch06LuxuryVsSecuritizedDebt },
  { id: "ch07", comp: Ep35Ch07ClickToCancelAndHorizon },
];

const EP35_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep35Short1Vertical },
  { id: "short2", comp: Ep35Short2Vertical },
];

const EP36_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep36Ch01 },
  { id: "ch02", comp: Ep36Ch02 },
  { id: "ch03", comp: Ep36Ch03 },
  { id: "ch04", comp: Ep36Ch04 },
  { id: "ch05", comp: Ep36Ch05 },
  { id: "ch06", comp: Ep36Ch06 },
  { id: "ch07", comp: Ep36Ch07 },
];

const EP36_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep36Short1Vertical },
  { id: "short2", comp: Ep36Short2Vertical },
];

const EP37_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep37Ch01 },
  { id: "ch02", comp: Ep37Ch02 },
  { id: "ch03", comp: Ep37Ch03 },
  { id: "ch04", comp: Ep37Ch04 },
  { id: "ch05", comp: Ep37Ch05 },
  { id: "ch06", comp: Ep37Ch06 },
  { id: "ch07", comp: Ep37Ch07 },
];

const EP37_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep37Short1Vertical },
  { id: "short2", comp: Ep37Short2Vertical },
];

const EP38_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep38Ch01 },
  { id: "ch02", comp: Ep38Ch02 },
  { id: "ch03", comp: Ep38Ch03 },
  { id: "ch04", comp: Ep38Ch04 },
  { id: "ch05", comp: Ep38Ch05 },
  { id: "ch06", comp: Ep38Ch06 },
  { id: "ch07", comp: Ep38Ch07 },
];

const EP38_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep38Short1Vertical },
  { id: "short2", comp: Ep38Short2Vertical },
];

const EP39_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep39Ch01 },
  { id: "ch02", comp: Ep39Ch02 },
  { id: "ch03", comp: Ep39Ch03 },
  { id: "ch04", comp: Ep39Ch04 },
  { id: "ch05", comp: Ep39Ch05 },
  { id: "ch06", comp: Ep39Ch06 },
  { id: "ch07", comp: Ep39Ch07 },
];

const EP39_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep39Short1Vertical },
  { id: "short2", comp: Ep39Short2Vertical },
];

const EP40_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep40Ch01 },
  { id: "ch02", comp: Ep40Ch02 },
  { id: "ch03", comp: Ep40Ch03 },
  { id: "ch04", comp: Ep40Ch04 },
  { id: "ch05", comp: Ep40Ch05 },
  { id: "ch06", comp: Ep40Ch06 },
  { id: "ch07", comp: Ep40Ch07 },
];

const EP40_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep40Short1Vertical },
  { id: "short2", comp: Ep40Short2Vertical },
];

const EP41_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep41Ch01 },
  { id: "ch02", comp: Ep41Ch02 },
  { id: "ch03", comp: Ep41Ch03 },
  { id: "ch04", comp: Ep41Ch04 },
  { id: "ch05", comp: Ep41Ch05 },
  { id: "ch06", comp: Ep41Ch06 },
  { id: "ch07", comp: Ep41Ch07 },
];

const EP41_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep41Short1Vertical },
  { id: "short2", comp: Ep41Short2Vertical },
];

const EP42_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep42Ch01 },
  { id: "ch02", comp: Ep42Ch02 },
  { id: "ch03", comp: Ep42Ch03 },
  { id: "ch04", comp: Ep42Ch04 },
  { id: "ch05", comp: Ep42Ch05 },
  { id: "ch06", comp: Ep42Ch06 },
  { id: "ch07", comp: Ep42Ch07 },
];

const EP42_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep42Short1Vertical },
  { id: "short2", comp: Ep42Short2Vertical },
];

const EP43_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep43Ch01 },
  { id: "ch02", comp: Ep43Ch02 },
  { id: "ch03", comp: Ep43Ch03 },
  { id: "ch04", comp: Ep43Ch04 },
  { id: "ch05", comp: Ep43Ch05 },
  { id: "ch06", comp: Ep43Ch06 },
  { id: "ch07", comp: Ep43Ch07 },
];

const EP43_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep43Short1Vertical },
  { id: "short2", comp: Ep43Short2Vertical },
];

const EP44_FULL_CHAPTERS: Array<{ id: string; comp: React.FC }> = [
  { id: "ch01", comp: Ep44Ch01 },
  { id: "ch02", comp: Ep44Ch02 },
  { id: "ch03", comp: Ep44Ch03 },
  { id: "ch04", comp: Ep44Ch04 },
  { id: "ch05", comp: Ep44Ch05 },
  { id: "ch06", comp: Ep44Ch06 },
  { id: "ch07", comp: Ep44Ch07 },
];

const EP44_VERTICALS: Array<{ id: string; comp: React.FC }> = [
  { id: "short1", comp: Ep44Short1Vertical },
  { id: "short2", comp: Ep44Short2Vertical },
];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="NotBoringEconomics-EP01">
        {EP01_VERTICALS.map(({ id, comp }) => {
          const v = getEp01Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP01_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp01Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep01PreviewOpen"
          component={Ep01PreviewOpen}
          durationInFrames={1740}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Ep01ThumbA"
          component={Ep01ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="Ep01ThumbB"
          component={Ep01ThumbB}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
        <Composition
          id="Ep01ThumbC"
          component={Ep01ThumbC}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP02">
        {EP02_VERTICALS.map(({ id, comp }) => {
          const v = getEp02Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP02_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp02Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep02ThumbA"
          component={Ep02ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP03">
        {EP03_VERTICALS.map(({ id, comp }) => {
          const v = getEp03Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP03_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp03Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep03ThumbA"
          component={Ep03ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP04">
        {EP04_VERTICALS.map(({ id, comp }) => {
          const v = getEp04Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP04_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp04Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep04ThumbA"
          component={Ep04ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP05">
        {EP05_VERTICALS.map(({ id, comp }) => {
          const v = getEp05Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP05_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp05Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep05ThumbA"
          component={Ep05ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP06">
        {EP06_VERTICALS.map(({ id, comp }) => {
          const v = getEp06Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP06_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp06Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep06ThumbA"
          component={Ep06ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP07">
        {EP07_VERTICALS.map(({ id, comp }) => {
          const v = getEp07Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP07_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp07Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep07ThumbA"
          component={Ep07ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP08">
        {EP08_VERTICALS.map(({ id, comp }) => {
          const v = getEp08Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP08_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp08Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep08ThumbA"
          component={Ep08ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP09">
        {EP09_VERTICALS.map(({ id, comp }) => {
          const v = getEp09Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP09_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp09Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep09ThumbA"
          component={Ep09ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP10">
        {EP10_VERTICALS.map(({ id, comp }) => {
          const v = getEp10Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP10_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp10Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep10ThumbA"
          component={Ep10ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP11">
        {EP11_VERTICALS.map(({ id, comp }) => {
          const v = getEp11Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP11_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp11Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep11ThumbA"
          component={Ep11ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP12">
        {EP12_VERTICALS.map(({ id, comp }) => {
          const v = getEp12Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP12_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp12Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep12ThumbA"
          component={Ep12ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP13">
        {EP13_VERTICALS.map(({ id, comp }) => {
          const v = getEp13Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP13_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp13Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep13ThumbA"
          component={Ep13ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP14">
        {EP14_VERTICALS.map(({ id, comp }) => {
          const v = getEp14Vertical(id);
          return (
            <Composition
              key={v.compId}
              id={v.compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP14_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp14Chapter(id);
          return (
            <Composition
              key={ch.compId}
              id={ch.compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep14ThumbA"
          component={Ep14ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP15">
        {EP15_VERTICALS.map(({ id, comp }) => {
          const v = getEp15Vertical(id);
          const compId = v.compId || EP15_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP15_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp15Chapter(id);
          const compId = ch.compId || EP15_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep15ThumbA"
          component={Ep15ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP16">
        {EP16_VERTICALS.map(({ id, comp }) => {
          const v = getEp16Vertical(id);
          const compId = v.compId || EP16_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP16_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp16Chapter(id);
          const compId = ch.compId || EP16_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep16ThumbA"
          component={Ep16ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP17">
        {EP17_VERTICALS.map(({ id, comp }) => {
          const v = getEp17Vertical(id);
          const compId = v.compId || EP17_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP17_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp17Chapter(id);
          const compId = ch.compId || EP17_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep17ThumbA"
          component={Ep17ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP18">
        {EP18_VERTICALS.map(({ id, comp }) => {
          const v = getEp18Vertical(id);
          const compId = v.compId || EP18_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP18_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp18Chapter(id);
          const compId = ch.compId || EP18_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep18ThumbA"
          component={Ep18ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP19">
        {EP19_VERTICALS.map(({ id, comp }) => {
          const v = getEp19Vertical(id);
          const compId = v.compId || EP19_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP19_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp19Chapter(id);
          const compId = ch.compId || EP19_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep19ThumbA"
          component={Ep19ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP20">
        {EP20_VERTICALS.map(({ id, comp }) => {
          const v = getEp20Vertical(id);
          const compId = v.compId || EP20_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP20_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp20Chapter(id);
          const compId = ch.compId || EP20_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep20ThumbA"
          component={Ep20ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP21">
        {EP21_VERTICALS.map(({ id, comp }) => {
          const v = getEp21Vertical(id);
          const compId = v.compId || EP21_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP21_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp21Chapter(id);
          const compId = ch.compId || EP21_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep21ThumbA"
          component={Ep21ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP22">
        {EP22_VERTICALS.map(({ id, comp }) => {
          const v = getEp22Vertical(id);
          const compId = v.compId || EP22_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP22_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp22Chapter(id);
          const compId = ch.compId || EP22_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep22ThumbA"
          component={Ep22ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP23">
        {EP23_VERTICALS.map(({ id, comp }) => {
          const v = getEp23Vertical(id);
          const compId = v.compId || EP23_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP23_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp23Chapter(id);
          const compId = ch.compId || EP23_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep23ThumbA"
          component={Ep23ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP24">
        {EP24_VERTICALS.map(({ id, comp }) => {
          const v = getEp24Vertical(id);
          const compId = v.compId || EP24_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP24_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp24Chapter(id);
          const compId = ch.compId || EP24_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep24ThumbA"
          component={Ep24ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP25">
        {EP25_VERTICALS.map(({ id, comp }) => {
          const v = getEp25Vertical(id);
          const compId = v.compId || EP25_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP25_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp25Chapter(id);
          const compId = ch.compId || EP25_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep25ThumbA"
          component={Ep25ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP26">
        {EP26_VERTICALS.map(({ id, comp }) => {
          const v = getEp26Vertical(id);
          const compId = v.compId || EP26_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP26_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp26Chapter(id);
          const compId = ch.compId || EP26_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep26ThumbA"
          component={Ep26ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP27">
        {EP27_VERTICALS.map(({ id, comp }) => {
          const v = getEp27Vertical(id);
          const compId = v.compId || EP27_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP27_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp27Chapter(id);
          const compId = ch.compId || EP27_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep27ThumbA"
          component={Ep27ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP28">
        {EP28_VERTICALS.map(({ id, comp }) => {
          const v = getEp28Vertical(id);
          const compId = v.compId || EP28_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP28_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp28Chapter(id);
          const compId = ch.compId || EP28_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep28ThumbA"
          component={Ep28ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP29">
        {EP29_VERTICALS.map(({ id, comp }) => {
          const v = getEp29Vertical(id);
          const compId = v.compId || EP29_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP29_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp29Chapter(id);
          const compId = ch.compId || EP29_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep29ThumbA"
          component={Ep29ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP30">
        {EP30_VERTICALS.map(({ id, comp }) => {
          const v = getEp30Vertical(id);
          const compId = v.compId || EP30_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP30_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp30Chapter(id);
          const compId = ch.compId || EP30_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep30ThumbA"
          component={Ep30ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP31">
        {EP31_VERTICALS.map(({ id, comp }) => {
          const v = getEp31Vertical(id);
          const compId = v.compId || EP31_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP31_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp31Chapter(id);
          const compId = ch.compId || EP31_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep31ThumbA"
          component={Ep31ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP32">
        {EP32_VERTICALS.map(({ id, comp }) => {
          const v = getEp32Vertical(id);
          const compId = v.compId || EP32_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP32_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp32Chapter(id);
          const compId = ch.compId || EP32_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep32ThumbA"
          component={Ep32ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP33">
        {EP33_VERTICALS.map(({ id, comp }) => {
          const v = getEp33Vertical(id);
          const compId = v.compId || EP33_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP33_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp33Chapter(id);
          const compId = ch.compId || EP33_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep33ThumbA"
          component={Ep33ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP34">
        {EP34_VERTICALS.map(({ id, comp }) => {
          const v = getEp34Vertical(id);
          const compId = v.compId || EP34_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP34_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp34Chapter(id);
          const compId = ch.compId || EP34_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep34ThumbA"
          component={Ep34ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP35">
        {EP35_VERTICALS.map(({ id, comp }) => {
          const v = getEp35Vertical(id);
          const compId = v.compId || EP35_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP35_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp35Chapter(id);
          const compId = ch.compId || EP35_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep35ThumbA"
          component={Ep35ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP36">
        {EP36_VERTICALS.map(({ id, comp }) => {
          const v = getEp36Vertical(id);
          const compId = v.compId || EP36_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP36_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp36Chapter(id);
          const compId = ch.compId || EP36_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep36ThumbA"
          component={Ep36ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP37">
        {EP37_VERTICALS.map(({ id, comp }) => {
          const v = getEp37Vertical(id);
          const compId = v.compId || EP37_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP37_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp37Chapter(id);
          const compId = ch.compId || EP37_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep37ThumbA"
          component={Ep37ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP38">
        {EP38_VERTICALS.map(({ id, comp }) => {
          const v = getEp38Vertical(id);
          const compId = v.compId || EP38_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP38_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp38Chapter(id);
          const compId = ch.compId || EP38_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep38ThumbA"
          component={Ep38ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP39">
        {EP39_VERTICALS.map(({ id, comp }) => {
          const v = getEp39Vertical(id);
          const compId = v.compId || EP39_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP39_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp39Chapter(id);
          const compId = ch.compId || EP39_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep39ThumbA"
          component={Ep39ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP40">
        {EP40_VERTICALS.map(({ id, comp }) => {
          const v = getEp40Vertical(id);
          const compId = v.compId || EP40_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP40_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp40Chapter(id);
          const compId = ch.compId || EP40_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep40ThumbA"
          component={Ep40ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP41">
        {EP41_VERTICALS.map(({ id, comp }) => {
          const v = getEp41Vertical(id);
          const compId = v.compId || EP41_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP41_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp41Chapter(id);
          const compId = ch.compId || EP41_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep41ThumbA"
          component={Ep41ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP42">
        {EP42_VERTICALS.map(({ id, comp }) => {
          const v = getEp42Vertical(id);
          const compId = v.compId || EP42_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP42_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp42Chapter(id);
          const compId = ch.compId || EP42_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep42ThumbA"
          component={Ep42ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP43">
        {EP43_VERTICALS.map(({ id, comp }) => {
          const v = getEp43Vertical(id);
          const compId = v.compId || EP43_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP43_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp43Chapter(id);
          const compId = ch.compId || EP43_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep43ThumbA"
          component={Ep43ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-EP44">
        {EP44_VERTICALS.map(({ id, comp }) => {
          const v = getEp44Vertical(id);
          const compId = v.compId || EP44_VERTICAL_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={v.durationFrames}
              fps={30}
              width={1080}
              height={1920}
            />
          );
        })}
        {EP44_FULL_CHAPTERS.map(({ id, comp }) => {
          const ch = getEp44Chapter(id);
          const compId = ch.compId || EP44_CHAPTER_COMP_IDS[id];
          return (
            <Composition
              key={compId}
              id={compId}
              component={comp}
              durationInFrames={ch.durationFrames}
              fps={30}
              width={1920}
              height={1080}
            />
          );
        })}
        <Composition
          id="Ep44ThumbA"
          component={Ep44ThumbA}
          durationInFrames={1}
          fps={30}
          width={1280}
          height={720}
        />
      </Folder>
      <Folder name="NotBoringEconomics-Brand">
        <Composition
          id="NBELogoV3SignalRed"
          component={NBELogoV3SignalRed}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="NBELogoV3EditorialDirect"
          component={NBELogoV3EditorialDirect}
          durationInFrames={1}
          fps={30}
          width={1024}
          height={1024}
        />
        <Composition
          id="NBEBannerYouTube"
          component={NBEBannerYouTube}
          durationInFrames={1}
          fps={30}
          width={2560}
          height={1440}
        />
        <Composition
          id="NBEBannerFacebook"
          component={NBEBannerFacebook}
          durationInFrames={1}
          fps={30}
          width={1640}
          height={624}
        />
        <Composition
          id="NBEVisualShowcase"
          component={NBEVisualShowcase}
          durationInFrames={180}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
