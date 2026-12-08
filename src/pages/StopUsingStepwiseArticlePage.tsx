import { Anchor, Container } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import NextArticleNav from '../components/NextArticleNav';
import { formatWritingDate, getWriting } from '../data/writings';

function StopUsingStepwiseArticlePage() {
  const writing = getWriting('/writing/stop-using-stepwise');

  return (
    <main className="article-page">
      <Container size="lg">
        <Anchor component={Link} to="/writing" className="article-back-link">
          <IconArrowLeft size={15} /> All writing
        </Anchor>

        <article className="article">
          <header className="article-header">
            <div className="article-kicker">{writing.tags.slice(0, 2).join(' · ')}</div>
            <h1>{writing.title}</h1>
            <p className="article-deck">
              Why stepwise selection is a poor default for regression modeling, and what to
              consider instead.
            </p>
            <div className="article-byline">
              <span>By Ian Sargent</span>
              <time dateTime={writing.date}>{formatWritingDate(writing.date)}</time>
            </div>
          </header>

          <div className="article-body">
            <section>
              <p>
                I used to think stepwise regression was a perfectly reasonable way to build a
                regression model. I was taught this method in multiple undergraduate courses; it
                was easy to implement, and it gave me a seemingly straightforward way to perform
                feature selection. It wasn&apos;t until my machine learning class that I started my
                questioning and learned just how dated it has become.
              </p>
              <p>
                I have since become more polarized on the topic that we need to stop teaching
                stepwise regression as the default approach to variable selection in regression
                modeling.
              </p>
            </section>

            <section>
              <h2>The problem with stepwise regression</h2>
              <p>
                For anyone unfamiliar, stepwise regression is an algorithmic approach to selecting
                predictors by repeatedly adding or removing variables based on some metric, such
                as the Akaike Information Criterion (AIC).
              </p>
              <p>There are three common approaches:</p>
              <ul className="article-list">
                <li>
                  <strong>Forward selection:</strong> Start with no predictors and add variables
                  one at a time. Those that lower AIC are kept in the model.
                </li>
                <li>
                  <strong>Backward elimination:</strong> Start with all predictors and remove
                  variables one at a time. If removing that variable lowers the AIC, the feature
                  is left out of the model.
                </li>
                <li>
                  <strong>Bidirectional selection:</strong> Combine the two, adding and removing
                  variables as the model evolves.
                </li>
              </ul>
              <p>
                At first, though, it sounds like the reasonable way to approach feature selection.
                The problem is that it is fundamentally dependent on the order in which variables
                enter and leave the model.
              </p>
              <p>
                Think about how many possible combinations of predictors you could construct from
                a dataset. With just 10 candidate predictors, there are over 1,000 possible
                nonempty combinations. The number of possible ways to approach model selection
                grows incredibly quickly. Stepwise regression takes a relatively narrow and greedy
                path and treats the resulting model as though it were the correct answer.
              </p>
              <p>There are several other problems:</p>
              <ul className="article-list">
                <li>
                  Correlated predictors can compete with one another, resulting in unstable
                  selections. Variance Inflation Factors (VIF) can help diagnose multicollinearity,
                  but they don&apos;t fix the underlying selection problem.
                </li>
                <li>
                  Overfitting is a real concern. Repeatedly testing variables against the same
                  dataset makes it easy to capture random noise rather than genuine relationships.
                </li>
                <li>
                  Results can be unstable. Small changes in the sample can produce entirely
                  different final models.
                </li>
              </ul>
              <p>
                Ultimately, stepwise regression gives us a model that survived a sequence of
                decisions. That doesn&apos;t necessarily make it an inherently good model.
              </p>
            </section>

            <section>
              <h2>Regularization &amp; LASSO</h2>
              <p>
                In 1996, statistician Robert Tibshirani introduced the Least Absolute Shrinkage and
                Selection Operator, or LASSO. His work helped to improve predictive accuracy and
                identify the most conducive predictors of the outcome.
              </p>
              <p>
                Rather than repeatedly adding and removing variables, LASSO introduces something
                called regularization.
              </p>
              <p>
                Regularization essentially penalizes a regression model&apos;s complexity by applying
                a term to the loss function that encourages smaller coefficients. The key with
                LASSO is that some coefficients can actually be shrunk all the way to zero (just
                like natural feature selection!)
              </p>
              <p>
                I prefer this approach to others because of its simplicity and the fact that
                variable selection doesn&apos;t have to be treated as an afterthought. It&apos;s built
                directly into the fitting process.
              </p>
              <p>
                LASSO also offers a more systematic alternative to manually searching through
                predictor combinations. Its regularization hyperparameter can be specifically
                tuned using cross-validation, allowing us to evaluate how well different levels of
                model complexity generalize to unseen data.
              </p>
              <p>
                This isn&apos;t to say that LASSO is perfect or universally superior. Correlated
                predictors, for example, can still make selection difficult. Ridge regression and
                Elastic Net are other useful alternatives when predictors are highly correlated.
              </p>
              <p>
                But it gives us a much more principled starting point than blindly hoping for a
                successful stepwise selection outcome.
              </p>
            </section>

            <section>
              <h2>Other Alternatives to Stepwise Selection</h2>
              <p>
                Depending on the objective of the analysis, there are several other approaches to
                explore:
              </p>
              <ul className="article-list">
                <li>
                  <strong>Elastic Net:</strong> Combines LASSO and Ridge regularization. It is
                  particularly useful when dealing with groups of correlated predictors.
                </li>
                <li>
                  <strong>Random Forest:</strong> Provides variable importance measures that help
                  identify which predictors were most used in decision tree predictions.
                </li>
                <li>
                  <strong>XGBoost:</strong> Similar to random forest, it offers several
                  feature-importance measures and can identify nonlinear relationships and
                  interactions that traditional regression might miss.
                </li>
              </ul>
              <p>
                The important distinction is that variable selection should reflect the goals of
                your analysis. Predictive modeling, explanatory modeling, and causal inference are
                not interchangeable. The best selection strategy for you may depend on whether you
                are prioritizing accurate predictions, exploratory analysis, or causal inference.
              </p>
            </section>

            <section>
              <h2>A final thought</h2>
              <p>
                I understand why stepwise regression remains popular. It&apos;s accessible, easy to
                explain, and widely available in most modern statistical software. But familiarity
                shouldn&apos;t be mistaken for methodological justification.
              </p>
              <p>
                We have spent decades developing better approaches to feature selection, and we
                ought to be teaching and using them.
              </p>
              <p>
                If your first instinct when building a regression model is to perform stepwise
                selection, I&apos;d encourage you to take a step back in favor of LASSO or Random
                Forest.
              </p>
            </section>
          </div>
        </article>
        <NextArticleNav />
      </Container>
    </main>
  );
}

export default StopUsingStepwiseArticlePage;
