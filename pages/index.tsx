import { useEffect, useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import { PoolsInfo } from "../components/shared/poolsInfos/PoolsInfo";
import { PosInfos } from "../components/shared/posInfos/PosInfos";
import { HeroSimulator } from "../components/shared/hero/HeroSimulator";
import { reqHomeDashboardOfPOSSummary } from "../services/httpReq";
import { useInterval } from "react-use";

export const IndexPage = () => {
  const [timestamp, setTimestamp] = useState(+new Date());
  const [posSummary, setPosSummary] = useState<any>({});

  useInterval(() => {
    setTimestamp(+new Date());
  }, 20000);

  useEffect(() => {
    reqHomeDashboardOfPOSSummary()
      .then(res => setPosSummary(res.data || {}))
      .catch(e => {
        console.error("get pos homepage summary info error: ", e);
      });
  }, [timestamp]);

  return (
    <AppLayout
      title="Conflux PoS Validators / Pools"
      desc="Find the best Pool / Validator to stake your CFX token on Conflux Network"
    >
      <div className="space-y-8">
        <HeroSimulator
          apy={posSummary.apy}
          totalNodes={posSummary.posAccountCount}
          latestBlock={posSummary.latestCommitted}
        />
        <PosInfos summaryInfo={posSummary} />
        <PoolsInfo />
      </div>
    </AppLayout>
  );
};

export default IndexPage;
