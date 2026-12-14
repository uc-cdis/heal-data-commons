import {
  DiscoveryIndexPanel,
  DiscoveryPageGetServerSideProps as getServerSideProps,
} from '@gen3/frontend';
import type { DiscoveryConfig } from '@gen3/frontend';
import Layout from '@/lib/Layouts';
import PageTitle from '@/lib/HealNav/PageTitle';
import { registerDiscoveryCustomCellRenderers } from '@/lib/Discovery/CustomCellRenderers';

registerDiscoveryCustomCellRenderers();

interface Props {
  discoveryConfig: DiscoveryConfig;
}

// Import from '@gen3/frontend', not '@gen3/frontend/pages': the /pages bundle
// ships its own SessionContext and cell renderer registry, so components from
// it cannot see Gen3Provider's session (useSession throws).
// HEAL has a single metadataConfig index, so no index selector is needed.
const DiscoveryPage = ({ discoveryConfig }: Props) => {
  const configuration = discoveryConfig?.metadataConfig?.[0];
  return (
    <Layout>
      <PageTitle pageName="Discovery" />
      {configuration && (
        <DiscoveryIndexPanel
          configuration={configuration}
          indexSelector={null}
        />
      )}
    </Layout>
  );
};

export { getServerSideProps };
export default DiscoveryPage;
