import { Anchor, Container } from '@mantine/core';
import { IconArrowLeft, IconFileTypePdf } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import Math from '../components/Math';
import NextArticleNav from '../components/NextArticleNav';
import { formatWritingDate, getWriting } from '../data/writings';

function CodeBlock({ code, language = 'r' }: { code: string; language?: string }) {
  return (
    <div className="article-code-block">
      <div className="article-code-language">{language}</div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

function OutputPlaceholder({
  title,
  type,
  image,
}: {
  title: string;
  type: 'table' | 'plot';
  image: string;
}) {
  return (
    <div className={`article-output-placeholder article-output-${type}`}>
      <div className="article-output-placeholder-label">OUTPUT · {title}</div>
      <div className="article-output-placeholder-content">
        <img src={image} alt={title} loading="lazy" />
      </div>
    </div>
  );
}

function LogisticRegressionArticlePage() {
  const writing = getWriting('/writing/logistic-regression');

  return (
    <main className="article-page">
      <Container size="lg">
        <Anchor component={Link} to="/writing" className="article-back-link">
          <IconArrowLeft size={15} /> All writing
        </Anchor>

        <article className="article logistic-regression-article">
          <header className="article-header">
            <div className="article-kicker">{writing.tags.slice(0, 2).join(' · ')}</div>
            <h1>{writing.title}</h1>
            <p className="article-deck">
              Modeling graduate admission decisions using my favorite model, 
              then interpreting the results in R as probabilities, odds, and log odds.
            </p>
            <div className="article-byline">
              <span>By Ian Sargent</span>
              <span>R · glm()</span>
              <time dateTime={writing.date}>{formatWritingDate(writing.date)}</time>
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
                One tempting first approach is to fit a straight line to the binary outcome.
                But a line can extend below 0 or above 1, even though probabilities must stay
                within that range. It also assumes a constant marginal gain: each additional
                GRE point would change the estimated admission probability by the same amount
                everywhere along the score range. That is a restrictive shape for a
                probability, which typically changes more quickly in some regions and levels
                off near 0 and 1.
              </p>
              <OutputPlaceholder
                title="straight-line fit to the binary outcome"
                type="plot"
                image={`${import.meta.env.BASE_URL}images/writing/logreg_straight_line.png`}
              />
              <p>
                The plot illustrates this mismatch. Logistic regression instead models the
                log odds as a linear combination of predictors, then transforms that value
                into a probability with the sigmoid function. The resulting probabilities
                stay between 0 and 1, and the change in probability is allowed to vary across
                the predictor range.
              </p>
              <p>
                For a single predictor, the sigmoid transformation is:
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
              <OutputPlaceholder
                title="admission_data preview"
                type="table"
                image={`${import.meta.env.BASE_URL}images/writing/logreg_initial_table.png`}
              />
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
              <OutputPlaceholder
                title="logged odds coefficient table"
                type="table"
                image={`${import.meta.env.BASE_URL}images/writing/logreg_logged_odds_coefs.png`}
              />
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
              <OutputPlaceholder
                title="odds coefficient table"
                type="table"
                image={`${import.meta.env.BASE_URL}images/writing/logreg_odds_coef.png`}
              />
            </section>

            <section>
<h2>Interpretations</h2>
              <p>
  These odds ratios describe association with the modeled outcome: whether an
  applicant's reported admission chance reaches the 70% cutoff. Each estimate
  compares applicants while holding the other predictors in the model constant.
  They do not describe causal effects or odds of an observed admissions decision.
              </p>

<h3>GRE Score</h3>
<p>
  For each one-point increase in GRE score, the estimated odds of reaching the
  cutoff increase by a factor of about 1.20, holding university rating and
  research experience constant. That is approximately a 19.97% increase in
  the odds per point. The estimate above 1 indicates a positive association
  with the modeled outcome.
</p>

<h3>University Rating</h3>
<p>
  For each one-point increase in university rating, the estimated odds of
  reaching the cutoff increase by a factor of about 2.474, holding GRE score
  and research experience constant. This corresponds to an increase of
  approximately 147% in the odds for each rating point.
</p>

<h3>Research Experience</h3>
<p>
  Applicants with research experience have estimated odds of reaching the
  cutoff about 1.695 times those of applicants without research experience,
  holding GRE score and university rating constant. This is approximately a
  70% increase in the odds.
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
              <p>
                A second view compares curves for university ratings 1 through 5, while
                holding GRE score and research experience constant. Since the estimated
                university-rating effect is positive, higher ratings correspond to higher
                modeled admission probabilities at the same GRE score.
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
              <div className="article-plot-grid">
    <OutputPlaceholder
      title="Single sigmoid · rating 3, research 1"
      type="plot"
      image={`${import.meta.env.BASE_URL}images/writing/logreg_single_sigmoid.png`}
    />
    <OutputPlaceholder
      title="Sigmoid curves · university ratings 1–5"
      type="plot"
      image={`${import.meta.env.BASE_URL}images/writing/logreg_multi_sigmoid.png`}
    />
              </div>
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
        <NextArticleNav />
      </Container>
    </main>
  );
}

export default LogisticRegressionArticlePage;
