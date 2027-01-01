import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import CodeFileBlock from "./CodeFileBlock";

interface ComposeFilesProps {
  /** Branch of the app repo to show the files from. */
  gitRef?: string;
}

const ComposeFiles = ({
  gitRef = "main",
}: ComposeFilesProps): React.ReactNode => {
  return (
    <Tabs>
      <TabItem value="compose.yml">
        <CodeFileBlock
          fileUrl={`https://raw.githubusercontent.com/teelur/budget-board/refs/heads/${gitRef}/compose.yml`}
          language="yml"
        />
      </TabItem>
      <TabItem value="compose.env">
        <CodeFileBlock
          fileUrl={`https://raw.githubusercontent.com/teelur/budget-board/refs/heads/${gitRef}/compose.env`}
          language="bash"
        />
      </TabItem>
    </Tabs>
  );
};

export default ComposeFiles;
