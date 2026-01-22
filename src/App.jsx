import { Aside } from "./components/Aside";
import Card from "./components/Card";
import { Container } from "./components/Container";
import { Main } from "./components/Main";
import { SearchInput } from "./components/SearchInput";
import { Typography } from "./components/Typography";

import styles from "./app.module.css";

import { DailyBudget } from "./components/DailyBudget";
import { SavingsStatus } from "./components/SavingsStatus";
import { Transactions } from "./components/Transactions";
import { Accounts } from "./components/Accounts";
import { Button } from "./components/Button";
import { IconCurrency, IconWallet } from "./components/Icon";

function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <SearchInput />
        <div>
          <Typography variant="h1">Olá, Paty!</Typography>
          <Typography variant="body">
            Veja como estão as suas finanças hoje.
          </Typography>
        </div>
        <section className={styles.grid}>
          <Card>
            <Card.Header>Orçamento diário disponível:</Card.Header>
            <Card.Body>
              <DailyBudget value={200} />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Progresso da meta financeira:</Card.Header>
            <Card.Body>
              <SavingsStatus percent={40} />
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Movimentação financeira</Card.Header>
            <Card.Body>
              <Transactions container={1} />
              <div className={styles.actions}>
                <Button>
                  <IconCurrency /> Adicionar Transação
                </Button>
              </div>
            </Card.Body>
          </Card>
          <Card>
            <Card.Header>Minhas Contas</Card.Header>
            <Card.Body>
              <Transactions container={2} />
              <div className={styles.actions}>
                <Button>
                  <IconWallet /> Adicionar Conta
                </Button>
              </div>
            </Card.Body>
          </Card>
        </section>
      </Main>
    </Container>
  );
}

export default App;
