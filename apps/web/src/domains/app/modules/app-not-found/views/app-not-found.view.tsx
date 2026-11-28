import { Container, Section, Typography } from "@eis/dds-ui";

import { AppNotFoundButtonView } from "./app-not-found-button.view";
import { appNotFoundViewStyles as styles } from "./app-not-found.view.styles";

export type AppNotFoundViewProps = {
  code: string;
  title: string;
  description: string;
  homeLabel: string;
};

export const AppNotFoundView = ({ code, title, description, homeLabel }: AppNotFoundViewProps) => {
  return (
    <Section paddingY="md">
      <Container>
        <div className={styles.card} data-color-mode="bold">
          <p className={styles.code}>{code}</p>
          <div className={styles.content}>
            <div className={styles.text}>
              <Typography.Heading component="h1" size="xxl">
                {title}
              </Typography.Heading>
              <Typography.Text size="lg">{description}</Typography.Text>
            </div>
            <AppNotFoundButtonView label={homeLabel} />
          </div>
        </div>
      </Container>
    </Section>
  );
};
