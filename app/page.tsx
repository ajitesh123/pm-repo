import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Star, Users, Target, Zap, Award, ArrowRight, Play, BookOpen, BarChart3 } from "lucide-react"

export default function HomePage() {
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
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
              Success Stories
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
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

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-accent/10 text-accent-foreground border-accent/20">
            Built by Google PMs • Trusted by 1000+ Product Managers
          </Badge>
          <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-6 text-balance">
            Master PM Interviews with <span className="text-primary">AI-Powered Practice</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
            The only mock interview platform built specifically for product managers. Practice with adaptive AI, get
            calibrated feedback, and land your dream PM role at top tech companies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <a href="https://app.toughtongueai.com/">
                <Play className="mr-2 h-5 w-5" />
                Start Free Practice
              </a>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              <BookOpen className="mr-2 h-5 w-5" />
              View Success Stories
            </Button>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-accent" />
              25 free minutes to start
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-accent" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-accent" />
              Available 24/7
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">Why Most PM Interview Prep Falls Short</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Generic platforms, expensive coaches, and uncalibrated feedback leave aspiring PMs unprepared for the real
              thing.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle className="text-lg">Generic Platforms</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Basic Q&A with no PM-specific scenarios or frameworks</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle className="text-lg">Expensive Coaches</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">$200+ per session with limited availability</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle className="text-lg">Peer Practice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Uncalibrated feedback from inexperienced partners</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-6 w-6 text-destructive" />
                </div>
                <CardTitle className="text-lg">Basic AI Tools</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Text-only interfaces with no visual frameworks</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-4">Why Tough Tongue AI Changes Everything</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built by Google PMs who've been on both sides of the interview table. Every scenario, framework, and
              feedback rubric is handcrafted for PM success.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">PM-Specific Content</Badge>
              <h3 className="font-heading font-bold text-2xl md:text-3xl mb-4">Hundreds of Handwritten PM Scenarios</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Practice with real scenarios from Google, Meta, Amazon, and Microsoft. From product design to strategy,
                analytics to execution - we cover every PM interview type.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Product Design & Strategy Questions</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Analytical & Metrics Deep Dives</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Execution & Technical Scenarios</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Behavioral Questions with STAR Method</span>
                </li>
              </ul>
            </div>
            <Card className="p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">1</span>
                  </div>
                  <span className="font-medium">Product Design: Teleportation Problem</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">2</span>
                  </div>
                  <span className="font-medium">Strategy: Pricing for New Market</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">3</span>
                  </div>
                  <span className="font-medium">Analytics: Metrics Deep Dive</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-sm">4</span>
                  </div>
                  <span className="font-medium">Execution: Root Cause Analysis</span>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <Card className="p-8 order-2 lg:order-1">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Interactive Coaching</h4>
                    <p className="text-sm text-muted-foreground">Learn frameworks with Google Slides</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Visual Tools</h4>
                    <p className="text-sm text-muted-foreground">Diagrams, cards, and whiteboarding</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Adaptive AI</h4>
                    <p className="text-sm text-muted-foreground">Intelligent follow-ups and challenges</p>
                  </div>
                </div>
              </div>
            </Card>
            <div className="order-1 lg:order-2">
              <Badge className="mb-4 bg-accent/10 text-accent-foreground border-accent/20">
                Hyper-Realistic Experience
              </Badge>
              <h3 className="font-heading font-bold text-2xl md:text-3xl mb-4">
                Visual Learning with Interactive Tools
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Unlike text-only platforms, our AI uses Google Slides, draws diagrams, and creates interactive cards.
                Practice exactly like real PM interviews with visual frameworks and whiteboarding.
              </p>
              <Button className="group" asChild>
                <a href="https://app.toughtongueai.com/">
                  Try Interactive Demo
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-secondary/10 text-secondary-foreground border-secondary/20">
                Calibrated Feedback
              </Badge>
              <h3 className="font-heading font-bold text-2xl md:text-3xl mb-4">
                Feedback That Actually Helps You Improve
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Get detailed, structured evaluation across all PM competencies. Our feedback is calibrated to the same
                standards used at top tech companies.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Structured evaluation framework</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Specific examples and improvements</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span>Comparison to hiring bar standards</span>
                </li>
              </ul>
            </div>
            <Card className="p-8 bg-gradient-to-br from-card to-muted/30">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Product Sense</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                    <Star className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Analytical Thinking</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Communication</span>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                    ))}
                    <Star className="h-4 w-4 text-muted-foreground" />
                    <Star className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    <strong>Key Improvement:</strong> Structure your product design approach using the CIRCLES method
                    for clearer communication.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-5xl mb-4">Real Results from Real PMs</h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of product managers who've landed their dream roles
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "I practiced with Tough Tongue AI daily for 3 weeks before my Google interviews. The AI coach walking me
                through frameworks with actual slides was a game-changer. Got the offer."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-primary">S</span>
                </div>
                <div>
                  <p className="font-semibold">Sarah Chen</p>
                  <p className="text-sm text-muted-foreground">Product Manager at Meta</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "After bombing my first PM interview, I tried everything. Tough Tongue AI was different. The AI actually
                caught when I was hand-waving through frameworks. Landed offers at both Stripe and Uber."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-primary">M</span>
                </div>
                <div>
                  <p className="font-semibold">Mike Rodriguez</p>
                  <p className="text-sm text-muted-foreground">Senior PM at Amazon</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "As an engineer moving to PM, I needed to build product sense fast. The calibrated feedback helped me
                understand exactly what interviewers look for. Worth every penny."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-primary">P</span>
                </div>
                <div>
                  <p className="font-semibold">Priya Patel</p>
                  <p className="text-sm text-muted-foreground">Transitioning from Engineering</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-4">
            Start Your PM Interview Preparation Today
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            The difference between landing your dream PM role and getting rejected often comes down to preparation
            quality.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-12">
            <Card className="p-8 border-2">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-heading">Free Trial</CardTitle>
                <CardDescription>Perfect for getting started</CardDescription>
                <div className="text-4xl font-bold font-heading mt-4">$0</div>
                <p className="text-muted-foreground">25 free minutes</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Complete mock interview</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Detailed feedback report</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>No credit card required</span>
                </div>
                <Button className="w-full mt-6 bg-transparent" variant="outline" asChild>
                  <a href="https://app.toughtongueai.com/">Start Free Practice</a>
                </Button>
              </CardContent>
            </Card>

            <Card className="p-8 border-2 border-primary relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl font-heading">Pro Access</CardTitle>
                <CardDescription>Unlimited practice & coaching</CardDescription>
                <div className="text-4xl font-bold font-heading mt-4">$20</div>
                <p className="text-muted-foreground">per month</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Unlimited mock interviews</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Interactive coaching sessions</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>All PM scenario collections</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Visual tools & frameworks</span>
                </div>
                <Button className="w-full mt-6" asChild>
                  <a href="https://app.toughtongueai.com/">Get Started Now</a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              <strong>Compare:</strong> Traditional coaching costs $200+ per session. Practice daily for two months for
              the cost of one coaching session.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-accent" />
                Built by Google PMs
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-accent" />
                1000+ successful candidates
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-accent" />
                Available 24/7
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
            Ready to Transform Your PM Interview Performance?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join thousands of PMs who've landed roles at Google, Meta, Amazon, and other top companies. Start with 25
            free minutes - no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
              <a href="https://app.toughtongueai.com/">
                <Play className="mr-2 h-5 w-5" />
                Start Free Practice Now
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              View Success Stories
            </Button>
          </div>
        </div>
      </section>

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
                  <a href="#" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Success Stories
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Free Trial
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    PM Interview Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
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
