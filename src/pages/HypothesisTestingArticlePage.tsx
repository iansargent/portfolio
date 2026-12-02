import { Anchor, Container } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import Math from '../components/Math';

function HypothesisTestingArticlePage() {
  return (
    <main className="article-page">
      <Container size="lg">
        <Anchor component={Link} to="/writing" className="article-back-link">
          <IconArrowLeft size={15} /> All writing
        </Anchor>

        <article className="article">
          <header className="article-header">
            <div className="article-kicker">Statistics · History of science</div>
            <h1>The History and Evolution of Statistical Hypothesis Testing</h1>
            <p className="article-deck">
              From early probability theory to the enduring philosophical divide between
              significance testing and Neyman-Pearson decision theory.
            </p>
            <div className="article-byline">
              <span>By Ian Sargent</span>
            </div>
          </header>

          <div className="article-body">
            <section>
              <h2>Introduction</h2>
              <p>Statistical hypothesis testing is a logical way to think about the natural world using likelihood and observed data. Throughout its history, scientists have increasingly recognized that variability is a natural feature of experimentation, meaning that conclusions about nature must be reached with that uncertainty in mind. Researchers began to interpret data probabilistically by asking how consistent an observation or set of observations was with an assumed explanation of a phenomenon, known as a null hypothesis.</p>
              <p>The formalized statistical testing procedures seen today did not appear suddenly as a finished and universally accepted method. Instead, they developed gradually from earlier work to understand randomness, measurement error, and the uncertainty of scientific observations. In the late eighteenth and early nineteenth centuries, Carl Friedrich Gauss and Pierre-Simon Laplace began developing probability theory while studying astronomical measurements and observational error. Their work introduced the normal distribution and methods for estimating unknown quantities from observed data. These ideas allowed scientists to describe patterns of variation and quantify uncertainty, though they did not yet offer a systematic method for determining whether an observed result was scientifically meaningful.</p>
              <p>As experimental science advanced, researchers increasingly required statistical techniques to interpret data collected from laboratory and field studies. Karl Pearson developed the chi-square test to quantify differences between observed and expected frequencies. William Sealy Gosset introduced the <Math>t</Math>-distribution to account for increased variation in small-sample experiments. Ronald A. Fisher later made profound advancements in significance testing, viewing p-values as subjective measures of the strength of evidence against a null hypothesis. Jerzy Neyman and Egon Pearson soon proposed a more formal decision procedure based on minimizing errors, introducing Type I and Type II errors, significance level, and statistical power.</p>
            </section>

            <section>
              <h2>Early Probability</h2>
              <p>Probability theory provides the foundation of all modern hypothesis testing frameworks. Abraham de Moivre was one of the leading figures in early probability theory, known for approximating the binomial distribution and for his work in actuarial science.</p>
              <p>The binomial distribution models the probability of observing <Math>k</Math> successes in <Math>n</Math> independent trials. Each trial is a Bernoulli trial with success probability <Math>p</Math> and failure probability <Math>q = 1-p</Math>.</p>
              <Math block>{`P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}`}</Math>
              <Math block>{`\\binom{n}{k}=\\frac{n!}{k!(n-k)!}`}</Math>
              <p>Computing binomial probabilities for large values of <Math>n</Math> becomes increasingly difficult without modern computing. In his <em>Doctrine of Chances</em>, de Moivre showed that the discrete binomial distribution could be accurately approximated using the continuous normal distribution. Though it is now called the Gaussian distribution, de Moivre was the first to formally discover it in his 1733 treatise.</p>
              <p>Beginning with Stirling's approximation,</p>
              <Math block>{`n! \\approx \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n`}</Math>
              <p>de Moivre substituted this approximation into the binomial formula and arrived at the approximation</p>
              <Math block>{`\\exp\\left(-\\frac{x^2}{2}\\right)`}</Math>
              <p>This was a useful approximation for calculating probabilities in complicated games of chance. To a historian, it was the crucial first step toward discovering the most important probability distribution underlying hypothesis testing assumptions.</p>

              <h3>Gauss and Maximum Likelihood</h3>
              <p>Carl Friedrich Gauss found that repeated measurements of the same quantity often produced inconsistent results due to measurement error. Assuming normally distributed errors, the most likely estimate of a true parameter is obtained by minimizing the sum of squared deviations.</p>
              <Math block>{`X_1,X_2,\\ldots,X_n \\overset{iid}{\\sim}\\mathcal{N}(\\mu,\\sigma^2)`}</Math>
              <p><strong>Step 1: Likelihood function</strong></p>
              <Math block>{`L(\\mu)=\\prod_{i=1}^{n}\\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\left(-\\frac{(x_i-\\mu)^2}{2\\sigma^2}\\right)`}</Math>
              <p><strong>Step 2: Log-likelihood</strong></p>
              <Math block>{`\\ell(\\mu)=-\\frac{n}{2}\\log(2\\pi\\sigma^2)-\\frac{1}{2\\sigma^2}\\sum_{i=1}^{n}(x_i-\\mu)^2`}</Math>
              <p>Since the first term does not depend on <Math>\mu</Math>, maximizing <Math>\ell(\mu)</Math> is equivalent to minimizing</p>
              <Math block>{`\\sum_{i=1}^{n}(x_i-\\mu)^2`}</Math>
              <p><strong>Step 3: Differentiate and solve</strong></p>
              <Math block>{`2n\\mu-2\\sum x_i=0`}</Math>
              <Math block>{`\\hat{\\mu}_{MLE}=\\bar{x}=\\frac{1}{n}\\sum_{i=1}^{n}x_i`}</Math>
              <p>Thus, the sample mean is the maximum likelihood estimator of <Math>\mu</Math> under the normal model. If errors are normal, then deviations from an expected hypothesis can be measured and compared.</p>

              <h3>Laplace and the Central Limit Theorem</h3>
              <p>Pierre-Simon Laplace generalized de Moivre's principle in 1812. His Central Limit Theorem underpins classical hypothesis testing: sample means become approximately normal as the sample size grows, regardless of the shape of the underlying population distribution.</p>
              <Math block>{`Z=\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\xrightarrow{d}\\mathcal N(0,1)`}</Math>
              <p>This result means that the behavior of sample means remains predictable even when the population distribution is unknown. It paved the way for methods that assign probabilities to observed outcomes and make inferences about population parameters.</p>
            </section>

            <section>
              <h2>The Birth of Statistical Tests</h2>
              <h3>Pearson's Chi-Square Test</h3>
              <p>Karl Pearson introduced the chi-square test in 1900 to evaluate goodness-of-fit for categorical data. It generalized distributional comparisons beyond the normal-distribution assumption.</p>
              <Math block>{`\\chi^2=\\sum\\frac{(O-E)^2}{E}`}</Math>
              <p>The statistic sums the squared deviations between observed frequencies <Math>O</Math> and expected frequencies <Math>E</Math>, divided by the expected frequency across all categories. In this setting, the p-value is the probability of discrepancies at least as extreme as those observed, due solely to random chance, assuming the theoretical distribution is correct.</p>

              <h3>A Horse-Kick Example</h3>
              <p>Ladislaus von Bortkewitsch recorded deaths by horse kick in the Prussian army from 1875 to 1894. Suppose the data follow a Poisson distribution,</p>
              <Math block>{`P(X=x)=\\frac{e^{-\\lambda}\\lambda^x}{x!}, \\quad x=0,1,2,\\ldots`}</Math>
              <p>Using <Math>\lambda=122/200=0.61</Math>, the observed and expected frequencies can be compared in a goodness-of-fit test.</p>
              <div className="article-table-wrap">
                <table className="article-table">
                  <thead><tr><th>Deaths (<Math>x</Math>)</th><th>Observed (<Math>O</Math>)</th><th>Expected (<Math>E</Math>)</th></tr></thead>
                  <tbody>
                    <tr><td>0</td><td>109</td><td>108.7</td></tr>
                    <tr><td>1</td><td>65</td><td>66.3</td></tr>
                    <tr><td>2</td><td>22</td><td>20.2</td></tr>
                    <tr><td>3</td><td>3</td><td>4.1</td></tr>
                    <tr><td>4</td><td>1</td><td>0.6</td></tr>
                    <tr><td>5+</td><td>0</td><td>0.1</td></tr>
                  </tbody>
                </table>
              </div>
              <Math block>{`X^2=\\sum\\frac{(O-E)^2}{E}=0.8485`}</Math>
              <Math block>{`P(X^2>0.8485)=0.973837`}</Math>
              <p>The small chi-square statistic indicates that the observed frequencies are very close to the expected frequencies under the Poisson model. There is little evidence of discrepancy between the data and the assumed distribution.</p>

              <h3>Gosset and the t-Distribution</h3>
              <p>Working as a quality-control analyst for Guinness, William Sealy Gosset routinely encountered small samples. For a normal population, the z-statistic is</p>
              <Math block>{`z=\\frac{\\bar x-\\mu}{\\sigma/\\sqrt n}`}</Math>
              <p>Researchers commonly substituted the sample standard deviation <Math>s</Math>,</p>
              <Math block>{`s=\\sqrt{\\frac{1}{n-1}\\sum_{i=1}^{n}(x_i-\\bar x)^2}`}</Math>
              <p>Gosset recognized that this substitution does not preserve the normal distribution. It introduces additional uncertainty in small samples. The resulting statistic is the <Math>t</Math>-statistic:</p>
              <Math block>{`t=\\frac{\\bar x-\\mu}{s/\\sqrt n}`}</Math>
              <p>Gosset published under the pseudonym “Student,” as Guinness barred employees from publishing academic research. The t-distribution corrected a practical problem that had affected small-sample research across fields and became foundational in medicine, psychology, economics, sociology, and ordinary least squares regression.</p>

              <h3>A Small-Sample Barley Trial</h3>
              <p>Suppose Guinness's current barley has mean extract yield <Math>\mu_0=72</Math>. Trial yields across eight small batches are</p>
              <Math block>{`65,70,68,74,66,71,63,69`}</Math>
              <p>The sample mean and standard deviation are</p>
              <Math block>{`\\bar X=\\frac{546}{8}=68.25`}</Math>
              <Math block>{`s=\\sqrt{\\frac{87.5}{7}}=\\sqrt{12.5}=3.536`}</Math>
              <p>The test statistic and approximate p-value are</p>
              <Math block>{`t=\\frac{68.25-72}{3.536/\\sqrt 8}=-3.000`}</Math>
              <Math block>{`P(T\\leq-3.000)\\approx0.020`}</Math>
              <p>This low p-value suggests that the new barley variety would likely produce lower extract yields than the current crop. At the time, Gosset would not have framed the conclusion in the modern terminology of formal hypothesis testing. The significance framework came in the following decade through the work of Ronald Fisher.</p>
            </section>

            <section>
              <h2>Fisher and ANOVA</h2>
              <p>Ronald Aylmer Fisher established several foundational concepts, including the null hypothesis and the p-value as probabilistic evidence against that hypothesis. A pharmaceutical researcher, for example, might test whether a drug reduces adverse symptoms. The null hypothesis would state that the drug has no effect. Evidence against the claim is summarized by the p-value.</p>
              <p>Fisher’s ANOVA method compares variation within groups with variation between groups. If between-group variance is much larger than within-group variance, the test yields a significant result, meaning at least one group differs from another.</p>
              <Math block>{`SS_{\\text{total}}=SS_{\\text{within}}+SS_{\\text{between}}`}</Math>
              <Math block>{`SS_{\\text{within}}=\\sum_{j=1}^{k}\\sum_{i=1}^{n_j}(x_{ij}-\\bar x_j)^2`}</Math>
              <Math block>{`SS_{\\text{between}}=\\sum_{j=1}^{k}n_j(\\bar x_j-\\bar x)^2`}</Math>
              <Math block>{`F=\\frac{SS_{\\text{between}}/(k-1)}{SS_{\\text{within}}/(N-k)}`}</Math>
              <p>Here, <Math>k</Math> is the number of groups, <Math>n_j</Math> is the size of group <Math>j</Math>, <Math>N</Math> is the total sample size, <Math>\bar x_j</Math> is the mean of group <Math>j</Math>, and <Math>\bar x</Math> is the grand mean. ANOVA can compare three or more group means in a single test while controlling the overall Type I error rate.</p>
            </section>

            <section>
              <h2>The Neyman-Pearson Framework</h2>
              <p>Jerzy Neyman and Egon Pearson reformulated hypothesis testing as a decision process. Fisher's approach never specified what each analysis was testing against. Neyman and Pearson argued that a decision requires two competing hypotheses and an explicit balance of the costs of being wrong in either direction.</p>
              <p>The Neyman-Pearson Lemma states that, for a null hypothesis <Math>H_0</Math> and alternative <Math>H_a</Math>, the most powerful test of size <Math>\alpha</Math> rejects <Math>H_0</Math> when the likelihood ratio exceeds a threshold <Math>k</Math>:</p>
              <Math block>{`\\Lambda(x)=\\frac{\\mathcal L(\\theta_1\\mid x)}{\\mathcal L(\\theta_0\\mid x)}>k`}</Math>
              <Math block>{`P(\\Lambda>k\\mid H_0)=\\alpha`}</Math>
              <p>A Type I error (false positive) occurs when <Math>H_0</Math> is rejected despite being true. Its probability is <Math>\alpha</Math>, the significance level chosen by the analyst. A Type II error (false negative) occurs when <Math>H_0</Math> is retained though <Math>H_a</Math> is true. Its probability is <Math>\beta</Math>. Statistical power, <Math>1-\beta</Math>, measures the test's ability to detect a true effect.</p>
              <p>This produces a fundamental tradeoff: making the rejection criterion stricter reduces Type I errors but increases Type II errors. Neyman and Pearson also formalized confidence intervals: over repeated sampling, an interval using <Math>1-\alpha</Math> coverage contains the true parameter at the specified rate.</p>

              <h3>Fisher's Critique</h3>
              <p>Fisher rejected the Neyman-Pearson insistence on a pre-specified alternative hypothesis. He viewed the p-value as evidence, not a decision rule, and believed natural science accumulates knowledge rather than simply accepting or rejecting claims. He also objected to repeated-sampling logic, which controls errors across hypothetical replications. Most experiments, Fisher argued, are narrow investigations into a specific phenomenon rather than instances of an indefinitely repeatable industrial process.</p>
              <p>Neyman answered that inductive reasoning without formal error guarantees was subjectivism dressed as science. The two men never reconciled their dispute, and the debate continues in modern statistics.</p>
            </section>

            <section>
              <h2>Conclusion</h2>
              <p>Modern statistical hypothesis testing is the result of centuries of discovery, debate, and refinement. Early probabilists laid the mathematical foundation: de Moivre revealed the shape of the normal curve, Gauss derived it from astronomical observations, and Laplace generalized it with the Central Limit Theorem. As experimental research expanded in the twentieth century, Pearson's chi-square test extended distributional comparisons, while Gosset's t-distribution resolved additional uncertainty introduced by small-sample experiments.</p>
              <p>Fisher combined these discoveries into a coherent significance-testing framework, formalizing the null hypothesis and p-value as continuous evidence against it. Neyman and Pearson transformed that framework into a formal decision process through alternative hypotheses, Type I and Type II errors, and statistical power. The philosophical disagreement remains unresolved, and the tension between interpreting a p-value as evidence and using it as a decision threshold continues to shape statistical practice.</p>
            </section>

            <section className="article-references">
              <h2>References</h2>
              <p>Baird, D. (2005). Significance tests, history and logic of. <em>Encyclopedia of Statistical Sciences.</em> https://doi.org/10.1002/0471667196.ess2438.pub2</p>
              <p>Box, J. F., &amp; Edwards, A. W. F. (2005). Fisher, Ronald Aylmer. <em>Encyclopedia of Biostatistics.</em> https://doi.org/10.1002/0470011815.b2a17045</p>
              <p>Cohen, J. (1988). <em>Statistical power analysis for the behavioral sciences</em> (2nd ed.). Lawrence Erlbaum.</p>
              <p>Fisher, R. A. (1925). <em>Statistical methods for research workers.</em> Oliver &amp; Boyd.</p>
              <p>Fisher, R. A. (1956). <em>Statistical methods and scientific inference.</em> Oliver &amp; Boyd.</p>
              <p>Lehmann, E. L. (1993). The Fisher, Neyman-Pearson theories of testing hypotheses: One theory or two? <em>Journal of the American Statistical Association, 88</em>(424), 1242–1249.</p>
              <p>Neyman, J. (1937). Outline of a theory of statistical estimation based on the classical theory of probability. <em>Philosophical Transactions of the Royal Society A, 236</em>, 333–380.</p>
              <p>Neyman, J., &amp; Pearson, E. S. (1933). On the problem of the most efficient tests of statistical hypotheses. <em>Philosophical Transactions of the Royal Society A, 231</em>, 289–337.</p>
              <p>Pearson, K. (1900). On the criterion that a given system of deviations from the probable in the case of a correlated system of variables is such that it can be reasonably supposed to have arisen from random sampling. <em>Philosophical Magazine, 50</em>(302), 157–175.</p>
              <p>Read, C. B. (2005). Gosset, William Sealy (“Student”). <em>Encyclopedia of Statistical Sciences.</em> https://doi.org/10.1002/0471667196.ess0894.pub2</p>
              <p>Salsburg, D. (2014). Hypothesis testing, with an historical perspective. <em>Wiley StatsRef: Statistics Reference Online.</em></p>
              <p>Stahl, S. (2006). The evolution of the normal distribution. <em>Mathematics Magazine, 79</em>(2), 96–113.</p>
              <p>Student. (1908). The probable error of a mean. <em>Biometrika, 6</em>(1), 1–25.</p>
            </section>
          </div>
        </article>
      </Container>
    </main>
  );
}

export default HypothesisTestingArticlePage;
