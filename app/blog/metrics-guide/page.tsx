import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, User, ExternalLink } from "lucide-react"

export default function MetricsGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">TT</span>
            </div>
            <span className="font-heading font-bold text-xl text-foreground">Tough Tongue AI</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="/#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              Success Stories
            </a>
            <a href="/#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
              Blog
            </a>
            <Button variant="outline" size="sm" asChild>
              <a href="https://app.toughtongueai.com/">Sign In</a>
            </Button>
            <Button size="sm" asChild>
              <a href="https://app.toughtongueai.com/">Get Started</a>
            </Button>
          </nav>
        </div>
      </header>

      {/* Blog Navigation */}
      <div className="container mx-auto px-4 py-6">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <a href="/blog" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </a>
        </Button>
      </div>

      {/* Article Header */}
      <article className="container mx-auto px-4 pb-12 max-w-4xl">
        <header className="mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Interview Preparation</Badge>
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-balance">
            The Complete Guide to Answering Product Management Interview Metrics Questions
          </h1>
          <div className="flex items-center gap-6 text-muted-foreground mb-6">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Ajitesh Abhishek</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>15 min read</span>
            </div>
          </div>
          <p className="text-xl text-muted-foreground text-pretty">
            Master the art of metrics questions with this comprehensive framework used by successful PMs at Google,
            Meta, Amazon, and other top tech companies.
          </p>
        </header>

        {/* Introduction */}
        <section className="prose prose-lg max-w-none mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">Introduction</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Product metrics questions are among the most common and critical question types in PM interviews. They test
            your ability to think analytically about measuring product success, demonstrating your understanding of how
            to connect user behaviors to business outcomes. This guide will equip you with a proven framework to
            structure your answers effectively and think like a seasoned product manager.
          </p>
          <p className="text-lg text-muted-foreground mb-6">Metrics questions evaluate several key competencies:</p>
          <ul className="space-y-2 text-lg text-muted-foreground mb-8">
            <li>
              <strong>Analytical thinking</strong>: Your ability to break down complex problems into measurable
              components
            </li>
            <li>
              <strong>Business acumen</strong>: Understanding how metrics tie to business goals and value creation
            </li>
            <li>
              <strong>User empathy</strong>: Recognizing which user actions truly indicate value and satisfaction
            </li>
            <li>
              <strong>Systems thinking</strong>: Balancing different types of metrics and understanding their
              interactions
            </li>
            <li>
              <strong>Practical judgment</strong>: Knowing what's measurable, what's meaningful, and what could go wrong
            </li>
          </ul>
        </section>

        {/* Common Question Examples */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">Common Question Examples</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Metrics questions come in various forms, but typically fall into these categories:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">Feature Launch Metrics</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>"What metrics would you track for launching Instagram Reels?"</li>
                <li>"How would you measure the success of Google Search's AI-powered features (SGE)?"</li>
                <li>"What metrics would you use for a new notification system in a mobile app?"</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">Product Success Metrics</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>"How would you measure success for Google Maps?"</li>
                <li>"What metrics would define success for Microsoft Teams during COVID?"</li>
                <li>"How would you track ChatGPT's launch success?"</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">Improvement Metrics</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>"What metrics would you use to improve LinkedIn engagement?"</li>
                <li>"How would you measure improvements to Amazon's recommendation algorithm?"</li>
                <li>"What metrics would track the improvement of sense of community within Facebook Groups?"</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-3">Business-Focused Metrics</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>"What metrics would you look at as a PM for Instagram ads?"</li>
                <li>"How would you define success for a Google Cloud product?"</li>
                <li>"What metrics would you track for a SaaS pricing model change?"</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Relevance Section */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">
            Relevance in the Life of a Product Manager
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            Understanding and selecting the right metrics is fundamental to a PM's daily work. Here's why mastering this
            skill matters beyond interviews:
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-xl mb-3">Strategic Decision Making</h3>
              <p className="text-muted-foreground mb-3">As a PM, metrics guide every major decision. They help you:</p>
              <ul className="space-y-1 text-muted-foreground ml-6">
                <li>• Prioritize features based on potential impact</li>
                <li>• Allocate resources to initiatives that move key indicators</li>
                <li>• Make data-driven arguments to stakeholders</li>
                <li>• Define success criteria before launching features</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-xl mb-3">Cross-Functional Alignment</h3>
              <p className="text-muted-foreground mb-3">Metrics serve as a common language across teams:</p>
              <ul className="space-y-1 text-muted-foreground ml-6">
                <li>
                  • <strong>Engineering</strong>: Helps define technical requirements and performance standards
                </li>
                <li>
                  • <strong>Design</strong>: Guides user experience decisions based on engagement patterns
                </li>
                <li>
                  • <strong>Marketing</strong>: Aligns acquisition strategies with product retention goals
                </li>
                <li>
                  • <strong>Sales</strong>: Connects product features to customer value propositions
                </li>
                <li>
                  • <strong>Leadership</strong>: Communicates product impact on business objectives
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Framework Section */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">
            The 4-Step Framework for Answering Metrics Questions
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Success in metrics questions comes from following a structured approach. This framework ensures
            comprehensive, thoughtful answers while managing interview time effectively.
          </p>

          <div className="space-y-8">
            <Card className="p-6 border-l-4 border-l-primary">
              <h3 className="font-semibold text-xl mb-4">Step 1: Ask Clarifying Questions (2-3 minutes)</h3>
              <p className="text-muted-foreground mb-4">
                Start by understanding the context and constraints. This shows strategic thinking and ensures your
                metrics align with actual business needs.
              </p>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium">Key areas to clarify:</h4>
                  <ul className="space-y-1 text-muted-foreground ml-6 mt-2">
                    <li>
                      • <strong>Product Scope</strong>: Which specific features or products are included?
                    </li>
                    <li>
                      • <strong>User Segments</strong>: Are we focusing on all users or specific segments?
                    </li>
                    <li>
                      • <strong>Business Context</strong>: What are the company's current priorities?
                    </li>
                    <li>
                      • <strong>Time Horizon</strong>: Initial launch period or steady-state performance?
                    </li>
                    <li>
                      • <strong>Success Definition</strong>: How do stakeholders define success?
                    </li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-accent">
              <h3 className="font-semibold text-xl mb-4">Step 2: Brainstorm Metrics - Go Broad (5-7 minutes)</h3>
              <p className="text-muted-foreground mb-4">
                Generate a comprehensive list of potential metrics by connecting business goals to user actions.
              </p>
              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-2">The Goal → Action → Metric Framework:</h4>
                <ol className="space-y-2 text-muted-foreground">
                  <li>
                    1. <strong>Define Business Goals</strong>: What is the product trying to achieve?
                  </li>
                  <li>
                    2. <strong>Map User Actions to Goals</strong>: What behaviors indicate progress?
                  </li>
                  <li>
                    3. <strong>Identify Metrics for Each Action</strong>: How do we measure these behaviors?
                  </li>
                </ol>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-secondary">
              <h3 className="font-semibold text-xl mb-4">Step 3: Finalize Metrics - Go Narrow (3-5 minutes)</h3>
              <p className="text-muted-foreground mb-4">
                Select 3-4 key metrics that best measure success. This constraint forces prioritization and ensures
                actionability.
              </p>
              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-2">The Rule of Three + One:</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>
                    • <strong>Primary Success Metric</strong>: The north star that defines overall success
                  </li>
                  <li>
                    • <strong>Supporting Metric</strong>: Provides context or measures a complementary aspect
                  </li>
                  <li>
                    • <strong>Business Impact Metric</strong>: Connects to revenue or strategic goals
                  </li>
                  <li>
                    • <strong>Guardrail Metric</strong>: Monitors for unintended negative consequences
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-l-destructive">
              <h3 className="font-semibold text-xl mb-4">Step 4: Conclude with Validation (2-3 minutes)</h3>
              <p className="text-muted-foreground mb-4">
                Demonstrate critical thinking by addressing potential issues and implementation considerations.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  • <strong>Benchmarking</strong>: Industry standards and competitive benchmarks
                </li>
                <li>
                  • <strong>False Positives/Negatives</strong>: What could mislead us?
                </li>
                <li>
                  • <strong>Implementation</strong>: Data collection and technical feasibility
                </li>
                <li>
                  • <strong>Action Triggers</strong>: What metric values would trigger investigation?
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Example Walkthrough */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">
            Detailed Example: Google Search's AI-Powered Features (SGE)
          </h2>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Step 1: Clarifying Questions</h3>
              <div className="space-y-3 text-muted-foreground">
                <p>"Before diving into metrics, I'd like to understand the context better:</p>
                <ul className="space-y-2 ml-6">
                  <li>
                    • <strong>Target users</strong>: Are we focusing on all Google Search users or specific segments?
                  </li>
                  <li>
                    • <strong>Launch phase</strong>: Is this the initial beta launch or steady-state measurement?
                  </li>
                  <li>
                    • <strong>Business goals</strong>: What's driving this launch - defensive against ChatGPT or
                    offensive for new capabilities?
                  </li>
                  <li>
                    • <strong>Success timeline</strong>: What's our timeframe for evaluating success?"
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Step 3: Final Metrics Selection</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-l-primary pl-4">
                  <h4 className="font-medium">1. Primary Success Metric - Adoption</h4>
                  <p className="text-muted-foreground">% of daily English searches using SGE in US/EU</p>
                </div>
                <div className="border-l-4 border-l-accent pl-4">
                  <h4 className="font-medium">2. Business Impact Metric</h4>
                  <p className="text-muted-foreground">Daily search volume (all searches)</p>
                </div>
                <div className="border-l-4 border-l-secondary pl-4">
                  <h4 className="font-medium">3. Quality Guardrail Metric</h4>
                  <p className="text-muted-foreground">
                    Composite quality score: Thumbs up/down ratio + human evaluation
                  </p>
                </div>
                <div className="border-l-4 border-l-muted pl-4">
                  <h4 className="font-medium">4. Engagement Depth Metric</h4>
                  <p className="text-muted-foreground">Follow-up question rate on SGE responses</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Advanced Concepts */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">Advanced Concepts and Pro Tips</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Leading vs. Lagging Indicators</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-primary">Leading Indicators (Predictive)</h4>
                  <p className="text-sm text-muted-foreground">Sign-ups, trial starts, feature discovery</p>
                </div>
                <div>
                  <h4 className="font-medium text-accent">Lagging Indicators (Confirmatory)</h4>
                  <p className="text-sm text-muted-foreground">Revenue, retention, customer satisfaction</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Avoiding Common Pitfalls</h3>
              <ul className="space-y-2 text-muted-foreground text-sm">
                <li>
                  • <strong>Vanity Metrics</strong>: Total users vs. active users
                </li>
                <li>
                  • <strong>Over-Optimization</strong>: Goodhart's Law in action
                </li>
                <li>
                  • <strong>Attribution Issues</strong>: Correlation vs. causation
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Industry Benchmarks */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">Industry-Specific Benchmarks</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-3">Social Media (DAU/MAU)</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>Excellent: &gt;60% (WhatsApp, Instagram)</li>
                <li>Good: 40-60% (Facebook, Snapchat)</li>
                <li>Average: 20-40% (Twitter, LinkedIn)</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-3">SaaS (Net Revenue Retention)</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>Excellent: &gt;120% (Snowflake, Datadog)</li>
                <li>Good: 100-120% (Most successful SaaS)</li>
                <li>Concerning: &lt;100%</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-3">E-commerce (Conversion)</h3>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>Excellent: &gt;3%</li>
                <li>Average: 1-2%</li>
                <li>Mobile: 50% lower than desktop</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Time Management */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">Time Management in Interviews</h2>

          <Card className="p-6 bg-muted/30">
            <h3 className="font-semibold mb-4">For a typical 45-minute interview with a metrics question:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 2-3 minutes: Clarifying questions</li>
                  <li>• 5-7 minutes: Brainstorming metrics</li>
                  <li>• 3-5 minutes: Narrowing and selecting</li>
                  <li>• 2-3 minutes: Validation and considerations</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Pro Tips:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• State your framework upfront</li>
                  <li>• Think out loud to show process</li>
                  <li>• Don't forget the guardrail metric</li>
                  <li>• If running short, explicitly prioritize</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>

        {/* Conclusion */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">Conclusion</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Mastering metrics questions requires both structured thinking and practical understanding of product
            management realities. The key is not memorizing specific metrics but understanding the framework for
            connecting business goals to user actions to measurable outcomes.
          </p>

          <Card className="p-6 bg-primary/5 border-primary/20">
            <h3 className="font-semibold mb-4">Remember these core principles:</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                1. <strong>Structure beats spontaneity</strong>: Follow the 4-step framework consistently
              </li>
              <li>
                2. <strong>Quality over quantity</strong>: Three well-reasoned metrics beat ten random ones
              </li>
              <li>
                3. <strong>Balance is critical</strong>: Mix metric types for comprehensive coverage
              </li>
              <li>
                4. <strong>Reality matters</strong>: Consider measurement feasibility and potential pitfalls
              </li>
              <li>
                5. <strong>Business connection is essential</strong>: Every metric must tie to clear business value
              </li>
            </ul>
          </Card>
        </section>

        {/* Practice Questions */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-2xl md:text-3xl mb-6">Metrics Interview Questions to Practice</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Ready to put this framework into practice? Try these real PM interview scenarios:
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-4 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <h4 className="font-medium mb-2">Metrics Coach</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  General metrics question practice with adaptive AI feedback
                </p>
                <Button size="sm" variant="outline" asChild>
                  <a
                    href="https://app.toughtongueai.com/run/pm-interview-coach-metrics-questions-677800ed305e81f4d9832ff2/"
                    className="flex items-center gap-2"
                  >
                    Practice Now <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="p-4 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <h4 className="font-medium mb-2">Instagram Stories Metrics</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Measure success for Instagram Stories feature launch
                </p>
                <Button size="sm" variant="outline" asChild>
                  <a
                    href="https://app.toughtongueai.com/run/pm-interview-metrics-instagram-stories-677e516b261d3f3e3803b950/"
                    className="flex items-center gap-2"
                  >
                    Practice Now <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="p-4 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <h4 className="font-medium mb-2">YouTube Analytics Metrics</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Define success metrics for YouTube's analytics dashboard
                </p>
                <Button size="sm" variant="outline" asChild>
                  <a
                    href="https://app.toughtongueai.com/run/pm-interview-metrics-youtube-analytics-679a1c9aea5045dfea91233d/"
                    className="flex items-center gap-2"
                  >
                    Practice Now <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="p-4 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <h4 className="font-medium mb-2">Slack Connect Launch</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Track metrics for Slack's cross-organization feature
                </p>
                <Button size="sm" variant="outline" asChild>
                  <a
                    href="https://app.toughtongueai.com/run/pm-interview-metrics-slack-connect-launch-685f7feae7753baafb867c0c/"
                    className="flex items-center gap-2"
                  >
                    Practice Now <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="p-4 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <h4 className="font-medium mb-2">Instagram Reels Metrics</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Compete with TikTok through strategic metrics selection
                </p>
                <Button size="sm" variant="outline" asChild>
                  <a
                    href="https://app.toughtongueai.com/run/pm-interview-metrics-instagram-reels-689857d2de3c1e02b0a3cc2a/"
                    className="flex items-center gap-2"
                  >
                    Practice Now <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="p-4 hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <h4 className="font-medium mb-2">ChatGPT Launch Metrics</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Measure success for OpenAI's breakthrough AI product
                </p>
                <Button size="sm" variant="outline" asChild>
                  <a
                    href="https://app.toughtongueai.com/run/pm-interview-metrics-chatgpt-launch-6864e0f926c4cf8c844282a5/"
                    className="flex items-center gap-2"
                  >
                    Practice Now <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-12 px-6 bg-primary/5 rounded-lg border border-primary/20">
          <h2 className="font-heading font-bold text-2xl mb-4">Ready to Master PM Metrics Questions?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Practice with our AI coach that provides calibrated feedback on your metrics reasoning. Start with 25 free
            minutes - no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href="https://app.toughtongueai.com/">Start Free Practice</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/blog">Read More Guides</a>
            </Button>
          </div>
        </section>
      </article>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">TT</span>
                </div>
                <span className="font-heading font-bold text-xl">Tough Tongue AI</span>
              </div>
              <p className="text-muted-foreground text-sm">
                The premier PM mock interview platform built by Google PMs for aspiring product managers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/#features" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="/#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="/#testimonials" className="hover:text-foreground transition-colors">
                    Success Stories
                  </a>
                </li>
                <li>
                  <a href="https://app.toughtongueai.com/" className="hover:text-foreground transition-colors">
                    Free Trial
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="/blog" className="hover:text-foreground transition-colors">
                    PM Interview Guide
                  </a>
                </li>
                <li>
                  <a href="/blog" className="hover:text-foreground transition-colors">
                    Framework Library
                  </a>
                </li>
                <li>
                  <a href="/blog" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>
              &copy; 2024 Tough Tongue AI. Built by a Google PM. Used by PMs at Meta, Amazon, Microsoft, and 100+ other
              companies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
