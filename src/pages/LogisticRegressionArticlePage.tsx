import { Anchor, Container } from '@mantine/core';
import { IconArrowLeft, IconFileTypePdf } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import Math from '../components/Math';

function CodeBlock({ code, language = 'r' }: { code: string; language?: string }) {
  return (
    <div className="article-code-block">
      <div className="article-code-language">{language}</div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

function OutputPlaceholder({ title, type }: { title: string; type: 'table' | 'plot' }) {
  return (
    <div className={`article-output-placeholder article-output-${type}`}>
      <div className="article-output-placeholder-label">OUTPUT · {title}</div>
      <div className="article-output-placeholder-content">
        {type === 'plot' ? 'Plot output' : 'Rendered table'}
      </div>
    </div>
  );
}

function LogisticRegressionArticlePage() {
  return (
    <main className="article-page">
      <Container size="lg">
        <Anchor component={Link} to="/writing" className="article-back-link">
          <IconArrowLeft size={15} /> All writing
        </Anchor>

        <article className="article logistic-regression-article">
          <header className="article-header">
            <div className="article-kicker">Statistics · Binary classification</div>
            <h1>An Introduction to Logistic Regression</h1>
            <p className="article-deck">
              Modeling graduate admission decisions using my favorite model, 
              then interpreting the results in R as probabilities, odds, and log odds.
            </p>
            <div className="article-byline">
              <span>By Ian Sargent</span>
              <span>R · glm()</span>
            </div>
          </header>

          <div className="article-resource-bar">
            <Anchor href="/papers/Logistic_Regression.pdf" target="_blank" rel="noreferrer" className="article-resource-link">
              <IconFileTypePdf size={18} /> Open slide deck
            </Anchor>
            <Anchor href="/papers/Logistic_Regression.pdf" download className="article-resource-link">
              Download PDF
            </Anchor>
            <Anchor href="/papers/LogisticRegression.Rmd" download className="article-resource-link">
              Download R Markdown
            </Anchor>
          </div>

          <section className="article-slide-embed" aria-label="Logistic regression slide deck">
            <iframe
              src="/papers/Logistic_Regression.pdf#view=FitH"
              title="Logistic Regression presentation slides"
            />
          </section>

          <div className="article-body">
            <section>
              <h2>The Example: Graduate Admissions</h2>
              <p>
                To make the ideas concrete, we will work with a dataset of 400 graduate-school
                applicants. Each row describes an applicant using measures such as GRE score,
                university rating, undergraduate GPA, research experience, and a reported
                chance of admission. The practical question for this walkthrough is: how do
                GRE score, university rating, and research experience relate to a higher
                estimated chance of admission?
              </p>
              <p>
                The dataset does not provide an observed yes-or-no admissions decision.
                Instead, the analysis turns its reported chance into a binary label: values
                of 0.70 or higher become <code>Admitted = 1</code>, and lower values become
                <code> Admitted = 0</code>. This cutoff is a simplifying choice for learning
                classification; it should not be mistaken for an actual decision made by an
                admissions committee.
              </p>
              <p>
                With that distinction in mind, we can fit a model to estimate the chance of
                falling above this cutoff. The result is a guided example of logistic
                regression, not a recommendation for making real admissions decisions.
              </p>
            </section>

            <section>
              <h2>Why Logistic Regression?</h2>
              <p>
                Logistic regression estimates the probability of a binary outcome rather than
                predicting a continuous response directly. Here, that outcome is whether the
                reported admission chance reaches the 70% cutoff. The model is suitable
                because the response variable is binary, and it naturally produces estimated
                probabilities between 0 and 1.
              </p>
              <p>
                The relationship between predictors and probabilities is modeled through the
                sigmoid function:
              </p>
              <Math block>{`p=\\frac{1}{1+e^{-(\\beta_0+\\beta_1x_1+\\cdots+\\beta_nx_n)}}`}</Math>
            </section>

            <section>
              <h2>Preparing the Data</h2>
              <p>
                The admission indicator and standardized GPA variable are created from the
                original dataset. These transformations make the response and one predictor
                explicit before fitting the model.
              </p>
              <CodeBlock code={`admission_data <- read.csv("Admission_Predict.csv")

admission_data <- admission_data |>
  mutate(
    Admitted = if_else(Chance.of.Admit >= 0.7, 1, 0),
    GPA = CGPA / 2.5
  )`} />
              <OutputPlaceholder title="admission_data preview" type="table" />
            </section>

            <section>
              <h2>Fitting the Model</h2>
              <p>
                GRE score, university rating, and research experience are used to estimate
                the probability of admission. The <code>binomial</code> family tells
                <code> glm()</code> to fit a logistic rather than linear regression model.
              </p>
              <CodeBlock code={`mod_df <- admission_data |>
  select(GRE.Score, University.Rating, Research, Admitted)

mod <- glm(
  Admitted ~ GRE.Score + University.Rating + Research,
  data = mod_df,
  family = "binomial"
)`} />
              <CodeBlock code={`mod |> tidy() |> 
  rename("logit_estimate" = "estimate") |> 
  gt()`} />
              <OutputPlaceholder title="logged odds coefficient table" type="table" />
            </section>

            <section>
              <h2>From Log Odds to Probability</h2>
              <p>
                The direct model coefficients describe changes in logged odds. Exponentiating
                those coefficients converts them into odds ratios, which are more familiar
                to interpret in applied work.
              </p>
              <CodeBlock code={`odds_estimates <- mod |>
  tidy(exponentiate = TRUE) |>
  mutate(across(where(is.numeric), round, digits = 5)) |>
  slice(-1) |>
  rename("odds_estimate" = "estimate")

odds_estimates |> gt()`} />
              <OutputPlaceholder title="odds coefficient table" type="table" />

              <h3>Coefficient Interpretation</h3>
              <p>
                A one-unit increase in a predictor is interpreted by holding all other
                predictors constant and comparing the corresponding odds ratio to 1.
                University rating and research experience are interpreted in the same way.
                The rendered table provides the exact estimates for each predictor.
              </p>
            </section>

            <section>
              <h2>Visualizing the Predicted Probability</h2>
              <p>
                Keeping university rating at 3 and research experience at 1 creates a single
                curve showing how estimated admission probability changes across GRE scores.
                The curve is not a straight line because probabilities are constrained to
                the interval between 0 and 1.
              </p>
                            <CodeBlock code={`single_curve_data <- tibble(
  GRE.Score = seq(
    min(admission_data$GRE.Score),
    max(admission_data$GRE.Score),
    length.out = 200
  ),
  University.Rating = 3,
  Research = 1
) 

single_curve_data <- single_curve_data |>
  mutate(
                  prob = predict(mod, newdata = single_curve_data, type = "response")
  )

admission_data |>
  ggplot(aes(GRE.Score, Admitted)) +
  geom_point(alpha = 0.35) +
  geom_line(
    data = single_curve_data,
    aes(GRE.Score, prob),
    color = "tomato",
    linewidth = 1
  ) +
  labs(
    title = "GRE Scores and Admission Probability",
    subtitle = "Applicants from Tier-3 Universities with Research Experience",
    x = "GRE Score",
    y = "Estimated Admission Probability"
  ) +
  theme_minimal()`} />
              <OutputPlaceholder title="GRE score sigmoid curve" type="plot" />
            </section>

            <section>
              <h2>Making a New Prediction</h2>
              <p>
                Once fitted, the model can accept a new applicant profile and return an
                estimated probability. This is the final step of the R Markdown workflow.
              </p>
              <CodeBlock code={`user_input <- data.frame(
  GRE.Score = 320,
  University.Rating = 4,
  Research = 1
)

user_pred <- predict(
  mod,
  newdata = user_input,
  type = "response"
)

cat(
  "Estimated probability:",
  round(user_pred * 100, 2),
  "%"
)`} />
              <OutputPlaceholder title="estimated admission probability" type="table" />
            </section>

            <section className="article-references">
              <h2>Resources</h2>
              <p>
                The complete slide deck is available as a PDF, and the original R Markdown
                source contains the full data preparation, plotting, model summary, and
                interactive prediction workflow.
              </p>
              <p>
                Stoltzfus, J. C. (2011). Logistic Regression: A Brief Primer.
                <em> Academic Emergency Medicine, 18</em>, 1099–1104.
              </p>
              <p>
                Menard, S. (1995). <em>Applied Logistic Regression Analysis.</em>
                SAGE Publications.
              </p>
            </section>
          </div>
        </article>
      </Container>
    </main>
  );
}

export default LogisticRegressionArticlePage;
