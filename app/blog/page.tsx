import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, User, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TT</span>
              </div>
              <span className="font-heading font-bold text-xl">Tough Tongue AI</span>
            </Link>
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Blog Content */}
      <main className="container mx-auto max-w-6xl px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Blog Header */}
          <div className="mb-12">
            <Badge className="mb-4 bg-cyan-100 text-cyan-800 hover:bg-cyan-200">Product Management</Badge>
            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-balance">
              PM Interview Mastery Blog
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Expert guides and frameworks from Google PMs to help you ace your product management interviews
            </p>
          </div>

          <div className="grid gap-8 mb-12">
            {/* Featured Article */}
            <Card className="p-8 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex items-start justify-between mb-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">Featured Guide</Badge>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>15 min read</span>
                  </div>
                </div>
              </div>
              <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
                <Link href="/blog/metrics-guide" className="hover:text-primary transition-colors">
                  The Complete Guide to Answering Product Management Interview Metrics Questions
                </Link>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Master the art of metrics questions with this comprehensive framework used by successful PMs at Google,
                Meta, Amazon, and other top tech companies. Learn the 4-step approach that transforms complex analytical
                problems into structured, winning answers.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>Ajitesh Abhishek</span>
                </div>
                <Button asChild>
                  <Link href="/blog/metrics-guide" className="flex items-center gap-2">
                    Read Guide <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </Card>

            {/* Second Article */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <Badge className="bg-cyan-100 text-cyan-800 hover:bg-cyan-200">Study Plan</Badge>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>15 min read</span>
                  </div>
                </div>
              </div>
              <h2 className="font-heading font-bold text-xl md:text-2xl mb-3">
                The Ultimate PM Interview Study Plan (2025 Guide)
              </h2>
              <p className="text-muted-foreground mb-4">
                A comprehensive 8-week preparation framework covering everything from finding companies to acing final
                rounds. Includes company-specific strategies, practice schedules, and proven tips from successful PMs.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4" />
                  <span>Ajitesh Abhishek</span>
                </div>
                <Button variant="outline" size="sm">
                  <span>Read More</span>
                </Button>
              </div>
            </Card>
          </div>
          {/* </CHANGE> */}

          {/* Table of Contents for Study Plan */}
          <Card className="mb-12 border-l-4 border-l-cyan-500">
            <CardHeader>
              <CardTitle className="text-lg">Ultimate PM Interview Study Plan - Contents</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>
                  <a href="#find-companies" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                    Find Companies
                  </a>
                </li>
                <li>
                  <a href="#schedule-interviews" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                    Schedule Interviews
                  </a>
                </li>
                <li>
                  <a href="#recruiter-resources" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                    Recruiter Resources
                  </a>
                </li>
                <li>
                  <a href="#create-a-plan" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                    Create a Plan
                  </a>
                </li>
                <li>
                  <a href="#how-to-practice" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                    How to Practice
                  </a>
                </li>
                <li>
                  <a href="#mock-interviews" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                    Mock Interviews
                  </a>
                </li>
                <li>
                  <a href="#pm-interview-tips" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                    PM Interview Tips
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Blog Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-slate-700 mb-8">Are you worried about acing your PM interviews?</p>

            <p className="mb-6">
              Preparing for the most commonly asked product interview questions can take a few weeks—but only if you
              have the right tools and approach.
            </p>

            <div className="bg-emerald-50 border-l-4 border-l-emerald-500 p-6 mb-8 rounded-r-lg">
              <p className="mb-0">
                <strong>✅ Verified:</strong> This guide was written by Ajitesh Abhishek, PM at Google who cracked
                interviews at Cisco, Google, and other top tech companies.
              </p>
            </div>

            {/* Blog Header */}
            <div className="mb-12">
              <Badge className="mb-4 bg-cyan-100 text-cyan-800 hover:bg-cyan-200">Product Management</Badge>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6 text-balance">
                The Ultimate PM Interview Study Plan (2025 Guide)
              </h1>

              <div className="flex items-center space-x-6 text-slate-600 mb-8">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Ajitesh Abhishek</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>Last updated January 2025</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>15 min read</span>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <Card className="mb-12 border-l-4 border-l-cyan-500">
              <CardHeader>
                <CardTitle className="text-lg">Article contents</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li>
                    <a href="#find-companies" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                      Find Companies
                    </a>
                  </li>
                  <li>
                    <a href="#schedule-interviews" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                      Schedule Interviews
                    </a>
                  </li>
                  <li>
                    <a href="#recruiter-resources" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                      Recruiter Resources
                    </a>
                  </li>
                  <li>
                    <a href="#create-a-plan" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                      Create a Plan
                    </a>
                  </li>
                  <li>
                    <a href="#how-to-practice" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                      How to Practice
                    </a>
                  </li>
                  <li>
                    <a href="#mock-interviews" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                      Mock Interviews
                    </a>
                  </li>
                  <li>
                    <a href="#pm-interview-tips" className="text-cyan-600 hover:text-cyan-800 hover:underline">
                      PM Interview Tips
                    </a>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Blog Content */}
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-slate-700 mb-8">Are you worried about acing your PM interviews?</p>

              <p className="mb-6">
                Preparing for the most commonly asked product interview questions can take a few weeks—but only if you
                have the right tools and approach.
              </p>

              <div className="bg-emerald-50 border-l-4 border-l-emerald-500 p-6 mb-8 rounded-r-lg">
                <p className="mb-0">
                  <strong>✅ Verified:</strong> This guide was written by Ajitesh Abhishek, PM at Google who cracked
                  interviews at Cisco, Google, and other top tech companies.
                </p>
              </div>

              <p className="mb-6">
                After experiencing the frustration of inadequate PM interview preparation tools firsthand, I built Tough
                Tongue AI to solve this exact problem. I've helped thousands of PMs land roles at Meta, Amazon,
                Microsoft, and 100+ other companies.
              </p>

              <p className="mb-8 font-semibold text-lg">
                This is the complete PM interview study plan that actually works in 2025.
              </p>

              <h2 id="find-companies" className="font-heading font-bold text-3xl mt-12 mb-6">
                Find Companies
              </h2>

              <p className="mb-6">
                First, you'll want to pick a few companies you are interested in and understand their specific PM
                interview styles.
              </p>

              <p className="mb-6">
                I'd recommend including your dream companies and "safety" companies that you'd consider working for or
                might want to use as an opportunity to practice for the dream companies.
              </p>

              <p className="mb-6">Each company has distinct interview patterns you need to master:</p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Top Companies PMs Are Applying To:</h3>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">Google PM Interviews:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      Heavy focus on product design (famous{" "}
                      <a
                        href="https://app.toughtongueai.com/run/google-pm-interviewer-676a419fae833c968b618f17/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Teleportation Problem
                      </a>
                      )
                    </li>
                    <li>Analytical questions with metrics deep-dives</li>
                    <li>System design components</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Meta PM Interviews:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Product sense and execution focus</li>
                    <li>Metrics and A/B testing scenarios</li>
                    <li>Root cause analysis problems</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Amazon PM Interviews:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Leadership principles-based questions</li>
                    <li>Customer obsession scenarios</li>
                    <li>Data-driven decision making</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Microsoft, Stripe, Uber PM Interviews:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Strategy and GTM questions</li>
                    <li>Technical product management</li>
                    <li>Cross-functional collaboration</li>
                  </ul>
                </div>
              </div>

              <div className="bg-blue-50 border-l-4 border-l-blue-500 p-6 mb-8 rounded-r-lg">
                <p className="mb-0">
                  <strong>🧠 Tip:</strong> Different companies emphasize different competencies. Google loves
                  hypothetical product design, Meta focuses on execution, Amazon obsesses over leadership principles.
                  Practice accordingly.
                </p>
              </div>

              <p className="mb-8">
                With Tough Tongue AI, we've created{" "}
                <a
                  href="https://app.toughtongueai.com/collections/6777ff4b305e81f4d9832fee/"
                  className="text-cyan-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  company-specific scenarios
                </a>{" "}
                for each of these companies based on actual interview experiences, so you're practicing exactly what
                you'll face.
              </p>

              <h2 id="schedule-interviews" className="font-heading font-bold text-3xl mt-12 mb-6">
                Schedule Interviews
              </h2>

              <p className="mb-6">
                Preparing for interviews is time-consuming and mentally exhausting. Here's the optimal scheduling
                strategy I've seen work for hundreds of successful candidates:
              </p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">The Smart Interview Timeline:</h3>

              <ol className="list-decimal pl-6 space-y-2 mb-6">
                <li>
                  <strong>Weeks 1-4:</strong> Foundation building with framework learning
                </li>
                <li>
                  <strong>Weeks 5-6:</strong> Intensive mock interview practice
                </li>
                <li>
                  <strong>Weeks 7-8:</strong> Company-specific preparation
                </li>
                <li>
                  <strong>Week 9+:</strong> Real interviews
                </li>
              </ol>

              <p className="mb-6">
                I recommend spacing all your screening interviews over two weeks, and limiting on-site interviews to one
                per week for lengthy processes.
              </p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Why This Timeline Works:</h3>

              <p className="mb-4">
                Most candidates make the mistake of jumping into interviews too quickly. They rely on:
              </p>
              <ul className="list-disc pl-6 space-y-1 mb-6">
                <li>
                  <strong>Free peer practice</strong> that lacks calibration
                </li>
                <li>
                  <strong>Expensive coaches</strong> at $200+/hour (unsustainable for regular practice)
                </li>
                <li>
                  <strong>Generic AI tools</strong> with scripted responses and no visual components
                </li>
              </ul>

              <p className="mb-6">
                Instead, build a sustainable practice routine with unlimited 24/7 access to calibrated mock interviews.{" "}
                <a
                  href="https://app.toughtongueai.com"
                  className="text-cyan-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start with 25 free minutes
                </a>{" "}
                to test your current level.
              </p>

              <div className="bg-blue-50 border-l-4 border-l-blue-500 p-6 mb-8 rounded-r-lg">
                <p className="mb-0">
                  <strong>🧠 Tip:</strong> Space similar types of interviews together so you can reuse your content and
                  preparation. Schedule all your product design interviews in the same week, then metrics interviews the
                  next week.
                </p>
              </div>

              <h2 id="recruiter-resources" className="font-heading font-bold text-3xl mt-12 mb-6">
                Recruiter Resources
              </h2>

              <p className="mb-6">
                Most companies are very open about what good looks like in an interview. Once your interviews are
                scheduled, you need resources that actually prepare you for these specific formats.
              </p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">What Recruiters Won't Tell You:</h3>

              <p className="mb-4">While recruiters share prep materials, they don't tell you that:</p>
              <ul className="list-disc pl-6 space-y-1 mb-6">
                <li>
                  Reading frameworks isn't enough—you need to <strong>see them visually</strong>
                </li>
                <li>
                  Static practice questions won't prepare you for <strong>adaptive follow-ups</strong>
                </li>
                <li>
                  Generic feedback won't help you <strong>improve systematically</strong>
                </li>
              </ul>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">The Visual Learning Advantage:</h3>

              <p className="mb-4">
                This is why Tough Tongue AI revolutionized PM interview prep with interactive coaching sessions:
              </p>

              <div className="mb-6">
                <h4 className="font-bold text-lg mb-3">Framework Coaching with Google Slides:</h4>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    <a
                      href="https://app.toughtongueai.com/run/pm-interview-coach-metrics-questions-677800ed305e81f4d9832ff2/"
                      className="text-cyan-600 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Metrics Framework Coach
                    </a>{" "}
                    - See frameworks in action
                  </li>
                  <li>
                    <a
                      href="https://app.toughtongueai.com/run/pm-interview-coach-strategy-questions-68a476ff9ceda7b1cd7d75e8/"
                      className="text-cyan-600 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Product Strategy Coach
                    </a>{" "}
                    - Visual strategy presentations
                  </li>
                  <li>
                    <a
                      href="https://app.toughtongueai.com/run/pm-a-b-testing-interview-coach-689b9edade3c1e02b0a41354/"
                      className="text-cyan-600 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      A/B Testing Coach
                    </a>{" "}
                    - Interactive experiment design
                  </li>
                  <li>
                    <a
                      href="https://app.toughtongueai.com/run/product-design-interview-tips-5-strategies-688bb9ca8021d1a72a3d25fa/"
                      className="text-cyan-600 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Product Design Coach
                    </a>{" "}
                    - Whiteboarding practice
                  </li>
                  <li>
                    <a
                      href="https://app.toughtongueai.com/run/pm-interview-coach-estimation-questions-68a618bf8d0f0a4514102eba/"
                      className="text-cyan-600 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Estimation Question Coach
                    </a>{" "}
                    - Market sizing with visuals
                  </li>
                </ul>
              </div>

              <p className="mb-8">
                Unlike reading a book or watching videos, our AI coaches <strong>show you with slides</strong>, walk
                through examples, and immediately have you practice with real scenarios.
              </p>

              <div className="bg-blue-50 border-l-4 border-l-blue-500 p-6 mb-8 rounded-r-lg">
                <p className="mb-0">
                  <strong>🧠 Tip:</strong> Don't just read about frameworks—practice them with visual tools exactly as
                  you'll use them in real interviews.
                </p>
              </div>

              <h2 id="create-a-plan" className="font-heading font-bold text-3xl mt-12 mb-6">
                Create a Plan
              </h2>

              <p className="mb-6">
                I gave myself 8-10 weeks and created a strict plan, studying 2 hours after work every day and a few
                hours over the weekend.
              </p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">
                The 2025 PM Interview Preparation Framework:
              </h3>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">Week 1-2: Foundation Building</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Master core PM frameworks with visual learning</li>
                    <li>Understand the six PM interview categories</li>
                    <li>
                      Practice with{" "}
                      <a
                        href="https://app.toughtongueai.com/collections/68660ed22d472a07c035786b/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        interactive coaching sessions
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Week 3-4: Category Deep Dives</h4>
                  <p className="mb-2">Focus on one area at a time:</p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Product Design:</strong>{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-design-a-smart-shoe-67e780636201a56a270bd7f4/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Smart Shoe Design
                      </a>
                      ,{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-product-design-interviewer-677e7d04261d3f3e3803b97e/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Generic Design Problems
                      </a>
                    </li>
                    <li>
                      <strong>Strategy:</strong>{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-pricing-strategy-question-677e4e38261d3f3e3803b940/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Pricing
                      </a>
                      ,{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-growth-strategy-question-677e4ed2261d3f3e3803b942/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Growth
                      </a>
                      ,{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-gtm-strategy-question-677e4fc7261d3f3e3803b94a/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GTM
                      </a>
                    </li>
                    <li>
                      <strong>Analytical:</strong>{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interviews-metrics-question-2--679a1c9aea5045dfea91233d/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Metrics
                      </a>
                      ,{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-a-b-test-679a1d29ea5045dfea91233f/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        A/B Testing
                      </a>
                      ,{" "}
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-estimation-question-677e54ed261d3f3e3803b95e/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Estimation
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Week 5-6: Execution & Technical</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <a
                        href="https://app.toughtongueai.com/run/pm-interview-root-cause-analysis-question-677e5207261d3f3e3803b952/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Root Cause Analysis
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://app.toughtongueai.com/run/system-design-instructor-with-interactive-tools-68029e9480f74730e28ccc25/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        System Design
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://app.toughtongueai.com/run/system-design-interview-web-crawler-676a42c0ae833c968b618f1b/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Web Crawler Design
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Week 7-8: Behavioral & Company-Specific</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <a
                        href="https://app.toughtongueai.com/run/interview-coach-star-method-679c5fcaa2e8b61e2103254c/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        STAR Method Practice
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://app.toughtongueai.com/run/interview-coach-customer-obsession-question-679c7279a2e8b61e21032560/"
                        className="text-cyan-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Customer Obsession
                      </a>
                    </li>
                    <li>Company-specific scenarios</li>
                  </ul>
                </div>
              </div>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Why Most Plans Fail:</h3>

              <p className="mb-4">Traditional approaches rely on:</p>
              <ul className="list-disc pl-6 space-y-1 mb-6">
                <li>
                  <strong>Static books</strong> that teach theory but not application
                </li>
                <li>
                  <strong>YouTube videos</strong> that you passively watch
                </li>
                <li>
                  <strong>Peer practice</strong> without proper evaluation criteria
                </li>
              </ul>

              <p className="mb-8">
                The difference? Active learning with immediate application, visual tools, and calibrated feedback.
              </p>

              <h2 id="how-to-practice" className="font-heading font-bold text-3xl mt-12 mb-6">
                How to Practice
              </h2>

              <p className="mb-6">
                It's important to practice with real questions and realistic interview simulations. Here's what actually
                works in 2025:
              </p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">The Problem with Current Practice Methods:</h3>

              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">Pramp (Free Peer Practice):</h4>
                  <ul className="list-disc pl-6 space-y-1 mb-2">
                    <li>Peers often lack PM experience</li>
                    <li>No standardized evaluation</li>
                    <li>You spend half your time interviewing others</li>
                  </ul>
                  <p>
                    <strong>Verdict:</strong> Won't prepare you for PM interview nuances
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Exponent (Human Coaches):</h4>
                  <ul className="list-disc pl-6 space-y-1 mb-2">
                    <li>$200/hour minimum</li>
                    <li>Limited availability</li>
                    <li>Too expensive for regular practice</li>
                  </ul>
                  <p>
                    <strong>Verdict:</strong> Great for final prep, unsustainable for skill building
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Basic AI Platforms:</h4>
                  <ul className="list-disc pl-6 space-y-1 mb-2">
                    <li>Pre-scripted questions with no follow-ups</li>
                    <li>Text-only interface (no diagrams, slides, or visual tools)</li>
                    <li>Generic feedback</li>
                  </ul>
                  <p>
                    <strong>Verdict:</strong> Won't simulate real PM interviews
                  </p>
                </div>
              </div>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">
                The Solution: Hyper-Realistic Interview Practice
              </h3>

              <p className="mb-4">With Tough Tongue AI, you get the actual interview environment:</p>

              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">Visual & Interactive Tools:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>
                      <strong>Draws diagrams</strong> for system architecture
                    </li>
                    <li>
                      <strong>Creates cards</strong> for prioritization exercises
                    </li>
                    <li>
                      <strong>Uses Google Slides</strong> for framework teaching
                    </li>
                    <li>
                      <strong>Whiteboarding capability</strong> for product design
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Adaptive AI That Actually Challenges You:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Asks intelligent follow-ups when you're vague</li>
                    <li>Challenges contradictions in your logic</li>
                    <li>Adapts difficulty based on responses</li>
                    <li>Probes deeper into your frameworks</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 border-l-4 border-l-gray-500 p-6 mb-8 rounded-r-lg">
                <p className="mb-0">
                  <strong>Example:</strong> If you mention "increasing user engagement" as a metric, the AI asks: "How
                  specifically would you measure engagement? What's your north star metric? How would you handle the
                  trade-off between engagement and user satisfaction?"—while showing you a framework slide to structure
                  your thinking.
                </p>
              </div>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Recommended Practice Schedule:</h3>

              <ul className="list-disc pl-6 space-y-1 mb-6">
                <li>
                  <strong>Daily:</strong> 1-2 mock interviews (30-45 minutes each)
                </li>
                <li>
                  <strong>Weekly:</strong> 1 full-length company-specific simulation
                </li>
                <li>
                  <strong>Bi-weekly:</strong> Review and refine weak areas with targeted practice
                </li>
              </ul>

              <p className="mb-8">
                At $20/month, you can practice daily for two months for the cost of one traditional coaching session.
              </p>

              <h2 id="mock-interviews" className="font-heading font-bold text-3xl mt-12 mb-6">
                Mock Interviews
              </h2>

              <p className="mb-6">
                In the case of interviews, practice is the key. And mock interviews are the best way to keep getting
                better at it.
              </p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">The Mock Interview Evolution:</h3>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">Traditional Mock Interviews:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Schedule days in advance</li>
                    <li>Pay $200+ per session</li>
                    <li>Limited to business hours</li>
                    <li>Inconsistent feedback quality</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">2025 Mock Interview Approach:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Available 24/7 instantly</li>
                    <li>Unlimited practice for $20/month</li>
                    <li>Calibrated, consistent feedback</li>
                    <li>Visual tools and interactive elements</li>
                  </ul>
                </div>
              </div>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Real Results from Real PMs:</h3>

              <div className="space-y-6 mb-8">
                <div className="bg-emerald-50 border-l-4 border-l-emerald-500 p-6 rounded-r-lg">
                  <p className="mb-2">
                    <strong>Sarah, Product Manager at Meta:</strong>
                  </p>
                  <p className="mb-0">
                    "I practiced with Tough Tongue AI daily for 3 weeks before my Google interviews. The AI coach
                    walking me through frameworks with actual slides before practice was a game-changer. The Root Cause
                    Analysis scenarios were exactly what I faced in the actual interview. Got the offer."
                  </p>
                </div>

                <div className="bg-blue-50 border-l-4 border-l-blue-500 p-6 rounded-r-lg">
                  <p className="mb-2">
                    <strong>Mike, Senior PM at Amazon:</strong>
                  </p>
                  <p className="mb-0">
                    "After bombing my first PM interview, I tried everything—Pramp, coaches, YouTube videos. Tough
                    Tongue AI was different. The AI actually caught when I was hand-waving through frameworks. Landed
                    offers at both Stripe and Uber."
                  </p>
                </div>

                <div className="bg-purple-50 border-l-4 border-l-purple-500 p-6 rounded-r-lg">
                  <p className="mb-2">
                    <strong>Priya, Transitioning from Engineering:</strong>
                  </p>
                  <p className="mb-0">
                    "As an engineer moving to PM, I needed to build product sense fast. The calibrated feedback helped
                    me understand exactly what interviewers look for. Worth every penny."
                  </p>
                </div>
              </div>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">How to Maximize Mock Interviews:</h3>

              <ol className="list-decimal pl-6 space-y-1 mb-6">
                <li>
                  <strong>Start with coaching sessions</strong> to learn frameworks visually
                </li>
                <li>
                  <strong>Practice with increasing difficulty</strong> as you improve
                </li>
                <li>
                  <strong>Focus on weak areas</strong> identified through calibrated feedback
                </li>
                <li>
                  <strong>Simulate real conditions</strong> with timed sessions
                </li>
              </ol>

              <div className="bg-cyan-50 border-l-4 border-l-cyan-500 p-6 mb-8 rounded-r-lg">
                <p className="mb-0">
                  <strong>ℹ️ Important:</strong> Every interview ends with detailed, calibrated feedback including:
                  structured evaluation across PM competencies, specific examples of strengths and improvements,
                  comparison to hiring bar standards, and actionable next steps.
                </p>
              </div>

              <h2 id="pm-interview-tips" className="font-heading font-bold text-3xl mt-12 mb-6">
                PM Interview Tips
              </h2>

              <p className="mb-6">
                After helping thousands of PMs prepare, here are the tips that actually make a difference:
              </p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Signs You're Ready:</h3>

              <ol className="list-decimal pl-6 space-y-1 mb-6">
                <li>
                  <strong>No fear of mock interviews:</strong> You actively look forward to practice
                </li>
                <li>
                  <strong>Consistent framework application:</strong> You naturally structure responses
                </li>
                <li>
                  <strong>Adaptive thinking:</strong> You handle curveballs and follow-ups smoothly
                </li>
                <li>
                  <strong>Visual communication:</strong> You can explain concepts with diagrams and slides
                </li>
                <li>
                  <strong>Calibrated confidence:</strong> You know where you stand against the hiring bar
                </li>
              </ol>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Common Mistakes to Avoid:</h3>

              <ul className="list-disc pl-6 space-y-1 mb-6">
                <li>
                  <strong>Over-preparing with passive content:</strong> Reading books won't make you interview-ready
                </li>
                <li>
                  <strong>Under-practicing with visual tools:</strong> Real interviews use whiteboards and diagrams
                </li>
                <li>
                  <strong>Ignoring company-specific patterns:</strong> Each company has unique expectations
                </li>
                <li>
                  <strong>Practicing with uncalibrated feedback:</strong> Random opinions won't help you improve
                </li>
              </ul>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">The 2025 PM Interview Checklist:</h3>

              <div className="mb-6">
                <p className="mb-4">
                  <strong>If you're serious about PM interviews, you need:</strong>
                </p>
                <ul className="space-y-2">
                  <li>✅ PM-specific practice (not generic behavioral questions)</li>
                  <li>✅ Visual learning with slides, diagrams, and cards (not just text chat)</li>
                  <li>✅ Interactive coaching that teaches frameworks (not just Q&A)</li>
                  <li>✅ Intelligent, adaptive interviews (not static scripts)</li>
                  <li>✅ Calibrated feedback (not random peer opinions)</li>
                  <li>✅ Affordable, unlimited practice (not $200/hour)</li>
                  <li>✅ Content from successful PMs (not generic content writers)</li>
                </ul>
              </div>

              <p className="mb-8 font-semibold">Tough Tongue AI delivers all of this.</p>

              <h3 className="font-heading font-bold text-2xl mt-8 mb-4">Final Preparation Timeline:</h3>

              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">2 Weeks Before Interview:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Daily mock interviews</li>
                    <li>Company-specific scenario practice</li>
                    <li>Review all feedback patterns</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">1 Week Before:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Focus on weak areas</li>
                    <li>Practice with timer pressure</li>
                    <li>Refine your stories and examples</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Day Before:</h4>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Light practice only</li>
                    <li>Review your framework notes</li>
                    <li>Get good rest</li>
                  </ul>
                </div>
              </div>

              <h2 className="font-heading font-bold text-3xl mt-12 mb-6">Start Your PM Interview Journey Today</h2>

              <p className="mb-6">
                The difference between landing your dream PM role and getting rejected often comes down to preparation
                quality. While others practice with basic tools or burn money on coaches, you can build real PM
                interview skills with:
              </p>

              <ol className="list-decimal pl-6 space-y-1 mb-8">
                <li>
                  <strong>Hundreds of handwritten scenarios</strong> covering every PM interview type
                </li>
                <li>
                  <strong>Visual learning tools</strong> including slides, diagrams, and interactive cards
                </li>
                <li>
                  <strong>Adaptive AI</strong> that simulates real interview dynamics
                </li>
                <li>
                  <strong>Calibrated feedback</strong> based on actual hiring bars
                </li>
                <li>
                  <strong>Unlimited practice</strong> for less than the cost of a single coaching session
                </li>
              </ol>

              <div className="text-center py-12">
                <h3 className="font-heading font-bold text-2xl mb-6">
                  Ready to transform your PM interview performance?
                </h3>
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white px-8 py-6 text-lg"
                >
                  <a href="https://app.toughtongueai.com/" target="_blank" rel="noopener noreferrer">
                    Start with 25 free minutes
                  </a>
                </Button>
                <p className="text-slate-600 mt-4">
                  No credit card required. No scheduling hassles. Just open your laptop and start practicing.
                </p>
              </div>

              <hr className="my-12" />

              <p className="text-sm text-slate-600 mb-8">
                <em>
                  P.S. I update the platform weekly with new scenarios based on the latest interview trends at top
                  companies. When Google changes their interview process, you'll be practicing the new format within
                  days, not months.
                </em>
              </p>

              <h2 className="font-heading font-bold text-3xl mt-12 mb-6">Frequently Asked Questions</h2>

              <div className="space-y-6 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">
                    Q: How is this different from just reading PM interview books?
                  </h4>
                  <p>
                    A: Books teach frameworks; we make you apply them under pressure with visual tools. Our AI coaches
                    use Google Slides to teach concepts, draw diagrams during system design, and create interactive
                    cards for prioritization—just like real interviews.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Q: Can I practice specific companies' interview styles?</h4>
                  <p>
                    A: Yes. We have company-specific scenarios for Google, Meta, Amazon, Microsoft, and others, based on
                    actual interview experiences.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Q: What if I'm transitioning to PM from another role?</h4>
                  <p>
                    A: Perfect. Our calibrated feedback helps you understand exactly where you stand and what to
                    improve. Many successful users came from engineering, consulting, or marketing backgrounds.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Q: How long should I prepare for PM interviews?</h4>
                  <p>
                    A: Most successful candidates prepare for 6-10 weeks with consistent daily practice. With unlimited
                    access, you can practice as much as needed without worrying about costs.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">Q: Do you offer group discounts for teams?</h4>
                  <p>
                    A: Yes. If your company wants to upskill multiple PMs or PM candidates, reach out for enterprise
                    pricing.
                  </p>
                </div>
              </div>

              <hr className="my-12" />

              <p className="text-center text-slate-600 font-medium">
                <em>
                  Built by a Google PM. Used by PMs at Meta, Amazon, Microsoft, and 100+ other companies. Join thousands
                  of PMs who've transformed their interview performance with Tough Tongue AI.
                </em>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
