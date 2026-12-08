import { Anchor, Container } from '@mantine/core';
import { IconArrowLeft, IconFileTypePdf } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import Math from '../components/Math';
import NextArticleNav from '../components/NextArticleNav';
import { formatWritingDate, getWriting } from '../data/writings';

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="article-code-block">
      <div className="article-code-language">R</div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

function CountRegressionArticlePage() {
  const writing = getWriting('/writing/count-regression-models');

  return (
    <main className="article-page">
      <Container size="lg">
        <Anchor component={Link} to="/writing" className="article-back-link">
          <IconArrowLeft size={15} /> All writing
        </Anchor>

        <article className="article count-regression-article">
          <header className="article-header">
            <div className="article-kicker">{writing.tags.slice(0, 2).join(' · ')}</div>
            <h1>{writing.title}</h1>
            <p className="article-deck">
              Modeling event frequencies with Poisson, negative binomial, and zero-inflated
              regression in R.
            </p>
            <div className="article-byline">
              <span>By Ian Sargent</span>
              <span>R · GLMs</span>
              <time dateTime={writing.date}>{formatWritingDate(writing.date)}</time>
            </div>
          </header>

          <div className="article-body">
            <section>
              <h2>Introduction</h2>
              <p>
                While linear regression is a key analysis tool to predict many continuous outcomes, 
                there exists an entire world of regression models which link variables linearly called 
                Generalized Linear Models. GLMs cover various types of outcomes such as continuous, 
                binary, or count variables. Linear regression is a special case of a GLM in which the 
                assumed outcome distribution is normally distributed. 
              </p>
              <p>
                This article will outline other models we can use to predict outcomes, specifically 
                count data. For example, count GLMs can help us model the number of goals a football 
                club scores in a match or the number of rare birds spotted in certain deforested areas. 
                I've personally used a count regression model to predict the number of violent and 
                nonviolent crime incidents in Washington, DC, neighborhoods. Count outcomes are commonly 
                modeled with Poisson, negative binomial, or zero-inflated regression models, depending 
                on the outcome distribution.
              </p>
            </section>

            <section>
              <h2>Poisson Regression</h2>
              <p>
                Poisson regression models operate under the assumption that the counted outcome follows a 
                Poisson distribution, where low count observations are most likely to occur. The 
                distribution has one parameter, <Math>\lambda</Math>, which represents both its
                mean and variance:
              </p>
              <Math block>{`P(X=x)=\\frac{e^{-\\lambda}\\lambda^x}{x!}, \\quad x=0,1,2,\\ldots`}</Math>
              <Math block>{`E[X]=\\operatorname{Var}(X)=\\lambda`}</Math>
              <p>
                This equal-mean-and-variance assumption is restrictive in practice. A useful first
                check is to compare the sample mean and variance. Pearson's chi-square goodness-of-fit
                test can then compare the observed count frequencies with those expected under the
                fitted Poisson model.
              </p>

              <h3>Example: Predicting Municipal Service Requests</h3>
              <p>
                Imagine observing the number of service requests in <Math>N=1000</Math> towns,
                along with each town's population, population density, and median income. Population
                should be treated as exposure: a town with 50,000 residents will naturally have more
                opportunities for requests than a town with 2,000 residents, even if its request rate
                is the same.
              </p>
              <div className="article-table-wrap">
                <table className="article-table">
                  <thead><tr><th>Statistic</th><th>Result</th></tr></thead>
                  <tbody>
                    <tr><td>Mean</td><td>About 2.7</td></tr>
                    <tr><td>Variance</td><td>About 2.7</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                The mean and variance are approximately equal, supporting a Poisson model as a
                reasonable starting point.
              </p>

              <CodeBlock code={`poisson_model <- glm(
  service_requests ~ income + density +
    offset(log(population / 10000)),
  family = poisson(link = "log"),
  data = poisson_data
)`} />
              <p>
                The offset expresses population in units of 10,000 residents and fixes that term’s
                coefficient at 1. It allows the model to estimate income and density effects on
                municipal request rates while adjusting for population size.
              </p>

              <h3>Assessing Model Fit</h3>
              <p>
                Before interpreting coefficients, the Poisson distribution should be checked against
                the observed counts. One approach compares observed frequencies with frequencies
                expected from each municipality’s fitted mean.
              </p>
              <div className="article-table-wrap">
                <table className="article-table">
                  <thead><tr><th>Test statistic (<Math>\chi^2</Math>)</th><th>P-value</th></tr></thead>
                  <tbody><tr><td>1.595</td><td>0.207</td></tr></tbody>
                </table>
              </div>
              <p>
                At <Math>\alpha=0.05</Math>, the p-value of 0.207 means we fail to reject the null
                hypothesis that the observed counts are consistent with the fitted Poisson model.
                This does not prove perfect fit; it means the test did not identify significant
                evidence against the model.
              </p>

              <h3>Rootograms</h3>
              <p>
                A rootogram compares observed count frequencies with frequencies expected under the
                fitted model. The square-root scale makes smaller deviations easier to inspect. It
                can reveal excess zeros, heavy tails, or systematic over- or underestimation.
              </p>
              <div className="article-figure">
                <img
                  src={`${import.meta.env.BASE_URL}images/writing/countreg_rootogram.png`}
                  alt="Rootogram comparing observed and expected frequencies"
                  loading="lazy"
                />
                <figcaption>Rootogram comparing observed and expected frequencies</figcaption>
              </div>
              <p>
                The rootogram shows that the Poisson model fits reasonably well, with only minor
                deviations. The model slightly underestimates the number of towns with zero requests
                and slightly overestimates towns with one request, but the overall fit is acceptable.
              </p>

              <h3>Interpreting Model Coefficients</h3>
              <p>
                Poisson regression uses a log link, so the raw coefficients are on a logarithmic
                scale. Exponentiating them produces incidence rate ratios (IRRs):
              </p>
              <Math block>{`\\operatorname{IRR}=e^{\\beta}`}</Math>
              <p>
                An IRR describes the multiplicative change in the expected event rate associated
                with a one-unit predictor increase, holding other variables constant.
              </p>
              <div className="article-table-wrap">
                <table className="article-table">
                  <thead>
                    <tr><th>Predictor</th><th>Coefficient</th><th>IRR</th><th>95% CI</th><th>Interpretation</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Income</td><td>0.0000126</td><td>1.0000126</td><td>1.0000061–1.0000191</td><td>About 0.0013% higher expected rate per $1</td></tr>
                    <tr><td>Density</td><td>0.0004017</td><td>1.0004017</td><td>1.0002166–1.0005870</td><td>About 0.0402% higher expected rate per unit</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                An IRR above 1 indicates a positive association, one below 1 indicates a negative
                association, and an IRR of exactly 1 indicates no change. Because the units matter,
                100 density units may be more meaningful than one unit in a practical interpretation.
              </p>

              <h3>Overdispersion</h3>
              <p>
                Real-world count data often violate the Poisson variance assumption:
              </p>
              <Math block>{`\\operatorname{Var}(X)>E(X)`}</Math>
              <p>
                This can happen when most observations have few events but a smaller group has many.
                Overdispersion can make Poisson standard errors too narrow, producing confidence
                intervals and significance tests that are misleading. The coefficients may remain
                useful, but their uncertainty should be modeled more carefully.
              </p>
            </section>

            <section>
              <h2>Negative Binomial Regression</h2>
              <p>
                Negative binomial regression builds on the Poisson framework but adds a dispersion
                parameter <Math>\theta</Math>. It can accommodate the extra variability that
                frequently appears in real count data.
              </p>
              <div className="article-table-wrap">
                <table className="article-table">
                  <thead><tr><th>Model</th><th>Expected value</th><th>Variance</th></tr></thead>
                  <tbody>
                    <tr><td>Poisson</td><td><Math>\mu</Math></td><td><Math>\mu</Math></td></tr>
                    <tr><td>Negative binomial</td><td><Math>\mu</Math></td><td><Math>\mu+\mu^2/\theta</Math></td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                Smaller values of <Math>\theta</Math> allow more variability. 
              </p>
              <p>
              Key: As <Math>\theta </Math> becomes large, the negative binomial distribution approaches the Poisson distribution.
              </p>
              <h3>Example: Traffic Accidents</h3>
              <p>
                Consider annual accidents across road segments. Traffic volume, road length, speed
                limits, and intersections may all predict accident counts, while unobserved road
                design, driver behavior, and environmental factors can add heterogeneity.
              </p>
              <div className="article-table-wrap">
                <table className="article-table">
                  <thead><tr><th>Statistic</th><th>Result</th></tr></thead>
                  <tbody>
                    <tr><td>Mean accidents</td><td>1.284</td></tr>
                    <tr><td>Variance</td><td>3.701</td></tr>
                    <tr><td>Variance-to-mean ratio</td><td>2.882</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                In our case, the sample variance is nearly three times the sample mean, suggesting overdispersion.
                Fitting a Poisson model with an exposure offset for road length produces a Pearson
                dispersion statistic of 1.787, providing additional evidence that the Poisson model
                underestimates the variability.
              </p>

              <p>
                The negative binomial model is fit with <code>MASS::glm.nb()</code>, which estimates
                both the regression coefficients and the dispersion parameter.
              </p>
              <CodeBlock code={`nb_model <- glm.nb(
  accidents ~ traffic_volume + speed_limit +
    intersections + offset(log(exposure)),
  data = nb_data
)`} />
              <p>
                The fitted model estimates <Math>\theta=1.603</Math>. Traffic volume, speed limit,
                and intersections are all statistically significant, and their positive coefficients
                suggest that larger values are associated with greater expected accident counts,
                holding the other predictors constant.
              </p>
              <div className="article-table-wrap">
                <table className="article-table">
                  <thead><tr><th>Predictor</th><th>IRR</th><th>Interpretation</th></tr></thead>
                  <tbody>
                    <tr><td>Traffic volume</td><td>1.000034</td><td>Higher traffic is associated with a higher expected accident rate.</td></tr>
                    <tr><td>Speed limit</td><td>1.022211</td><td>About 2.2% higher expected rate per one-unit increase.</td></tr>
                    <tr><td>Intersections</td><td>1.080440</td><td>Each additional intersection is associated with an 8.044% higher expected accident rate.</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                IRRs are also calculated for negative binomial regression models. The
                important distinction is that negative binomial regression accommodates the additional
                variability identified in the data rather than forcing variance to equal the mean.
              </p>
            </section>

            <section>
              <h2>Zero-Inflated Models</h2>
              <p>
                What happens when a dataset contains substantially more zeros than a standard Poisson
                or negative binomial model predicts? A zero count may represent two different
                processes. In some observations, the event cannot occur at all; in others, it could
                occur but happens to occur zero times.
              </p>
              <p>
                Zero-inflated models combine a model for the excess zeros with a conventional count
                model:
              </p>
              <ul className="article-list">
                <li><strong>Zero-inflated Poisson (ZIP)</strong> uses a Poisson count process.</li>
                <li><strong>Zero-inflated negative binomial (ZINB)</strong> uses a negative binomial count process.</li>
              </ul>
              <p>
                A famous example for this is hospital visits. One community component may represent structural
                barriers that prevent visits, while the count component represents susceptible
                communities and the number of visits they are expected to generate.
              </p>
            </section>

            <section>
              <h2>Choosing the Appropriate Model</h2>
              <p>
                A practical workflow is to examine the response distribution, compare mean and
                variance, inspect excess zeros, fit Poisson as a baseline, and then consider negative
                binomial or zero-inflated alternatives when the data-generating process warrants
                them. Residuals, goodness-of-fit tests, predictive performance, and substantive
                interpretation should guide the final choice.
              </p>
            </section>


            <section>
              <h2>Conclusion</h2>
              <p>
                Count regressions are a great way to predict counted outcomes with statistical 
                inference.
              </p>
              <p>
                Model selection should be guided by distributional assumptions and evidence of 
                fit. As I will state in many of my writings, model selections should never be made 
                solely based on p-values!
              </p>
              <p>
                I want to thank Jacob Martin, Ph.D., one of my favorite professors and mentors
                during my time at the University of Vermont. He taught me both data science and 
                statistics, and our conversations outside the classroom greatly expanded my understanding 
                of statistical methods and their underlying principles. Zero-inflated models were 
                one of those topics, so it felt appropriate to acknowledge him here.
              </p>
            </section>
          </div>
        </article>
        <NextArticleNav />
      </Container>
    </main>
  );
}

export default CountRegressionArticlePage;
