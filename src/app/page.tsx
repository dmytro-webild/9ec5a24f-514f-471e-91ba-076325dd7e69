"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Facebook, Film, Instagram, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Programs",
          id: "#programs",
        },
        {
          name: "Trainers",
          id: "#trainers",
        },
        {
          name: "Membership",
          id: "#membership",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Blog",
          id: "#blog",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Dangal Gym"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Transform Your Body. Transform Your Life."
      description="Hyderabad's Premier Fitness Destination, Dangal Gym offers state-of-the-art equipment, expert trainers, and personalized programs designed to help you achieve your fitness goals."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-training-gym_23-2148024297.jpg",
          imageAlt: "Luxurious gym interior with modern equipment",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-woman-exercising-with-dumbbells_23-2149338059.jpg",
          imageAlt: "Person lifting weights in a dynamic gym setting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-fit-people-training-outdoors_52683-136415.jpg",
          imageAlt: "Group fitness class in action",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-gym-equipment_23-2148197736.jpg",
          imageAlt: "Row of treadmills and cardio equipment",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-friends-training-together-with-dumbbells_23-2149391997.jpg",
          imageAlt: "Personal trainer assisting a client",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-muscular-build-woman-plank-pose-exercising-home_637285-5180.jpg",
          imageAlt: "Athlete performing bodyweight exercise",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/workout-man_1098-14473.jpg",
          imageAlt: "Person lifting weights in a dynamic gym setting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/gymnastics-pommel-horse-close-up_23-2148752828.jpg",
          imageAlt: "Luxurious gym interior with modern equipment",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-beautiful-young-woman-driving_23-2149085760.jpg",
          imageAlt: "Group fitness class in action",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/women-running-treadmill_1262-416.jpg",
          imageAlt: "Row of treadmills and cardio equipment",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/people-using-phones-gym_23-2147688494.jpg",
          imageAlt: "Personal trainer assisting a client",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/muscular-build-athlete-exercising-pushup-health-club_637285-8308.jpg",
          imageAlt: "Athlete performing bodyweight exercise",
        },
      ]}
      tagAnimation="slide-up"
      buttons={[
        {
          text: "Join Now",
          href: "#membership",
        },
        {
          text: "Book Free Trial",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      carouselPosition="right"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/woman-training-gym_23-2148024274.jpg",
          alt: "Woman training in gym",
        },
        {
          src: "http://img.b2bpic.net/free-photo/silhouette-man-gym_23-2148024304.jpg",
          alt: "Silhouette of man in gym",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-training-gym_23-2148024288.jpg",
          alt: "Woman training in gym",
        },
        {
          src: "http://img.b2bpic.net/free-photo/silhouette-woman-gym_23-2148024301.jpg",
          alt: "Silhouette of woman in gym",
        },
        {
          src: "http://img.b2bpic.net/free-photo/dumbbell_1203-3172.jpg",
          alt: "Dumbbell",
        },
      ]}
      avatarText="Join 2000+ members!"
      marqueeItems={[
        {
          type: "text",
          text: "Personalized Training",
        },
        {
          type: "text",
          text: "State-of-the-Art Equipment",
        },
        {
          type: "text",
          text: "Expert Certified Trainers",
        },
        {
          type: "text",
          text: "Supportive Community",
        },
        {
          type: "text",
          text: "Holistic Wellness",
        },
      ]}
      marqueeSpeed={30}
      showMarqueeCard={true}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="About Dangal Gym"
      description="Dangal Gym is Mehdipatnam, Hyderabad's premier fitness destination, committed to helping you achieve your health and wellness goals. We offer a world-class facility with modern equipment, expert certified trainers, and a supportive community. From personalized weight loss programs and muscle building regimens to functional training and nutrition guidance, we provide everything you need to transform your body and life."
      metrics={[
        {
          value: "15+",
          title: "Years Experience",
        },
        {
          value: "2000+",
          title: "Members Transformed",
        },
        {
          value: "50+",
          title: "Certified Trainers",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/pair-gloves-boxing-sport_23-2150367641.jpg"
      imageAlt="Interior of Dangal Gym with modern equipment"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="programs" data-section="programs">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "strength",
          title: "Strength Training",
          tags: [
            "Muscle Gain",
            "Powerlifting",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/man-his-routine_1098-773.jpg",
          imageAlt: "Person doing strength training",
        },
        {
          id: "weightloss",
          title: "Weight Loss Program",
          tags: [
            "Cardio",
            "Nutrition",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/young-happy-athletic-woman-doing-stretching-exercises-while-working-out-home_637285-5156.jpg",
          imageAlt: "Woman running on a treadmill",
        },
        {
          id: "musclebuilding",
          title: "Muscle Building",
          tags: [
            "Hypertrophy",
            "Bodybuilding",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-working-out-gym_23-2149517341.jpg",
          imageAlt: "Man doing bicep curls",
        },
        {
          id: "personal",
          title: "Personal Training",
          tags: [
            "1-on-1 Coaching",
            "Custom Plans",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-young-women-gym_23-2148419835.jpg",
          imageAlt: "Personal trainer with client",
        },
        {
          id: "functional",
          title: "Functional Training",
          tags: [
            "Agility",
            "Core Strength",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-man-with-leg-disability-exercising-city_23-2149375048.jpg",
          imageAlt: "Person doing functional training with ropes",
        },
        {
          id: "cardio",
          title: "Cardio Fitness",
          tags: [
            "Endurance",
            "Heart Health",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-riding-exercise-bike-gym_329181-12906.jpg",
          imageAlt: "Woman on an elliptical machine",
        },
        {
          id: "womens",
          title: "Women's Fitness",
          tags: [
            "Empowerment",
            "Community",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-training-weightlifting-gym_23-2149278037.jpg",
          imageAlt: "Group of women doing fitness exercises",
        },
        {
          id: "senior",
          title: "Senior Fitness",
          tags: [
            "Mobility",
            "Wellness",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/retired-couple-meditating-gym_23-2147776938.jpg",
          imageAlt: "Senior adult doing light exercise",
        },
      ]}
      title="Our Programs & Expertise"
      description="Discover a diverse range of programs tailored to every fitness level and goal, designed by our industry-leading experts to deliver optimal results."
    />
  </div>

  <div id="trainers" data-section="trainers">
      <TeamCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      members={[
        {
          id: "trainer-ashish",
          name: "Ashish Sharma",
          role: "Head Strength Coach",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-tired-man-sitting-gym_23-2149324750.jpg",
          imageAlt: "Ashish Sharma, Head Strength Coach",
        },
        {
          id: "trainer-pria",
          name: "Priya Singh",
          role: "Certified Nutritionist & PT",
          imageSrc: "http://img.b2bpic.net/free-photo/female-model-sport-bra-looks-seductive-with-hands-closed_114579-14185.jpg",
          imageAlt: "Priya Singh, Certified Nutritionist & PT",
        },
        {
          id: "trainer-vikram",
          name: "Vikram Reddy",
          role: "Functional Training Expert",
          imageSrc: "http://img.b2bpic.net/free-photo/young-confident-caucasian-sporty-woman-wearing-headband-wristbands-tenses-biceps-holding-dumbbells-isolated-white-space-with-copy-space_141793-60359.jpg",
          imageAlt: "Vikram Reddy, Functional Training Expert",
        },
        {
          id: "trainer-isha",
          name: "Isha Khan",
          role: "Women's Fitness Specialist",
          imageSrc: "http://img.b2bpic.net/free-photo/sport-person-training-with-hula-hoop_23-2149334323.jpg",
          imageAlt: "Isha Khan, Women's Fitness Specialist",
        },
      ]}
      title="Meet Our Expert Trainers"
      description="Our team of highly qualified and experienced trainers are dedicated to guiding you through every step of your fitness journey."
    />
  </div>

  <div id="membership" data-section="membership">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "monthly",
          badge: "Popular",
          price: "₹3,000",
          subtitle: "Per Month",
          buttons: [
            {
              text: "Join Now",
              href: "#contact",
            },
          ],
          features: [
            "Full Gym Access",
            "Locker & Shower Facilities",
            "Group Class Access",
            "Basic Nutrition Guide",
          ],
        },
        {
          id: "quarterly",
          badge: "Best Value",
          price: "₹8,000",
          subtitle: "Every 3 Months",
          buttons: [
            {
              text: "Join Now",
              href: "#contact",
            },
          ],
          features: [
            "Full Gym Access",
            "Locker & Shower Facilities",
            "Unlimited Group Classes",
            "Personalized Diet Plan",
            "1 Personal Training Session",
          ],
        },
        {
          id: "yearly",
          badge: "Premium",
          price: "₹28,000",
          subtitle: "Per Year",
          buttons: [
            {
              text: "Join Now",
              href: "#contact",
            },
          ],
          features: [
            "Full Gym Access",
            "Locker & Shower Facilities",
            "All Access Group Classes",
            "Advanced Nutrition Guidance",
            "12 Personal Training Sessions",
            "Dedicated Trainer Support",
          ],
        },
        {
          id: "premium-pt",
          badge: "Elite",
          price: "Custom",
          subtitle: "Per Program",
          buttons: [
            {
              text: "Inquire Now",
              href: "#contact",
            },
          ],
          features: [
            "Tailored 1-on-1 Coaching",
            "Advanced Performance Tracking",
            "Exclusive Program Design",
            "24/7 Trainer Support",
            "Priority Booking",
            "AI Fitness Assistant Access",
          ],
        },
      ]}
      title="Flexible Membership Plans"
      description="Choose the perfect plan to fit your fitness journey. Enjoy secure online payments and instant activation for immediate access to Dangal Gym."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Rahul Kumar",
          role: "Entrepreneur",
          testimonial: "Dangal Gym transformed my physique and boosted my confidence. The trainers are exceptional, and the atmosphere is incredibly motivating.",
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-sports-man-angry-expression_1194-2134.jpg",
          imageAlt: "Rahul Kumar's transformation",
        },
        {
          id: "2",
          name: "Ananya Sharma",
          role: "Software Engineer",
          testimonial: "I lost 15kgs thanks to Dangal Gym's personalized plans and nutrition guidance. It's more than a gym; it's a lifestyle change.",
          imageSrc: "http://img.b2bpic.net/free-photo/muscular-shirtless-athlete-doing-exercise-with-expander-gym_613910-20532.jpg",
          imageAlt: "Ananya Sharma's transformation",
        },
        {
          id: "3",
          name: "Sanjay Rao",
          role: "Bank Manager",
          testimonial: "The functional training programs at Dangal are challenging and effective. I've never felt stronger and more agile.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-training_23-2148603877.jpg",
          imageAlt: "Sanjay Rao's transformation",
        },
        {
          id: "4",
          name: "Pooja Gupta",
          role: "Homemaker",
          testimonial: "Dangal Gym provides a comfortable and empowering environment for women. The trainers are supportive, and I love the women's fitness classes.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-latin-couple-wearing-sportswear-standing-isolated-background-smiling-looking-camera-showing-fingers-doing-victory-sign-number-two_839833-25115.jpg",
          imageAlt: "Pooja Gupta's transformation",
        },
        {
          id: "5",
          name: "Mohammed Ali",
          role: "College Student",
          testimonial: "Building muscle and gaining strength has been an incredible journey here. The equipment is top-notch, and the community is fantastic.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-working-with-dumbbells_23-2148625799.jpg",
          imageAlt: "Mohammed Ali's transformation",
        },
        {
          id: "6",
          name: "Kavita Devi",
          role: "Yoga Instructor",
          testimonial: "As a fitness professional myself, I appreciate the high standards at Dangal Gym. It's truly a premium fitness experience in Hyderabad.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-men-practicing-yoga_23-2151406534.jpg",
          imageAlt: "Kavita Devi's testimonial",
        },
      ]}
      title="Our Members' Success Stories"
      description="Hear directly from our community and witness the inspiring transformations achieved at Dangal Gym. Your success is our passion."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "What are your business hours?",
          content: "Dangal Gym operates from 5:00 AM to 11:00 PM on weekdays (Monday-Friday) and 6:00 AM to 9:00 PM on weekends (Saturday-Sunday).",
        },
        {
          id: "faq-2",
          title: "Do you offer a free trial?",
          content: "Yes, we offer a complimentary one-day free trial for new members. You can book it through our website or by contacting us directly.",
        },
        {
          id: "faq-3",
          title: "What types of equipment do you have?",
          content: "We feature a wide range of modern, high-quality equipment including cardio machines (treadmills, ellipticals), free weights, strength training machines, and functional training gear.",
        },
        {
          id: "faq-4",
          title: "Can I get a personalized diet plan?",
          content: "Yes, our expert nutritionists provide personalized diet plans as part of our premium membership packages and personal training programs.",
        },
        {
          id: "faq-5",
          title: "Is personal training included in membership?",
          content: "Personal training sessions are included in our Quarterly and Yearly plans, with dedicated packages available for more intensive 1-on-1 coaching.",
        },
        {
          id: "faq-6",
          title: "Do you have separate sections for women?",
          content: "While our gym is inclusive, we offer dedicated women-only group classes and tailored programs focusing on female fitness needs.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about Dangal Gym, our services, membership, and facilities."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Fitness Insights & News"
      description="Stay updated with the latest in fitness, nutrition, and wellness. Our blog offers expert advice to help you on your journey."
      blogs={[
        {
          id: "blog-1",
          category: "Nutrition",
          title: "Top 5 Protein Sources for Muscle Growth",
          excerpt: "Discover the best protein-rich foods to fuel your muscle building journey and optimize your gains.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-female-sport-outfit-holding-white-sign_140725-85432.jpg",
          imageAlt: "Healthy food options for muscle growth",
          authorName: "Priya Singh",
          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-positivity-girl-smiling-camera-posing-with-crossed-arms-gym_231208-4660.jpg",
          date: "October 26, 2023",
        },
        {
          id: "blog-2",
          category: "Training",
          title: "The Ultimate Full-Body Workout Routine",
          excerpt: "Maximize your workout efficiency with this comprehensive full-body routine designed for all fitness levels.",
          imageSrc: "http://img.b2bpic.net/free-photo/physical-activity-stats-around-person_23-2150163330.jpg",
          imageAlt: "Man performing a full-body workout",
          authorName: "Ashish Sharma",
          authorAvatar: "http://img.b2bpic.net/free-photo/handsome-muscular-blond-male-white-t-shirt-holds-dumbbell-grey-artistic-background_613910-12772.jpg",
          date: "October 20, 2023",
        },
        {
          id: "blog-3",
          category: "Lifestyle",
          title: "Why Consistency is Key in Your Fitness Journey",
          excerpt: "Learn how small, consistent efforts lead to significant and lasting results in your health and fitness.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-sports-people-training-morning-gym_1157-32133.jpg",
          imageAlt: "Person consistently working out in a gym",
          authorName: "Vikram Reddy",
          authorAvatar: "http://img.b2bpic.net/free-photo/sweaty-athletic-woman-thinking-something-gym-s-dressing-room-after-boxing-training_637285-799.jpg",
          date: "October 15, 2023",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      tagAnimation="slide-up"
      title="Start Your Transformation Today"
      description="Visit us at Dangal Gym, located in Mehdipatnam, Hyderabad, or reach out to us directly. We're here to answer all your questions and help you begin your fitness journey."
      buttons={[
        {
          text: "Call Us: +91 96764 43944",
          href: "tel:+919676443944",
        },
        {
          text: "WhatsApp Us",
          href: "https://wa.me/919676443944",
        },
        {
          text: "View on Google Maps",
          href: "https://maps.app.goo.gl/example",
        },
      ]}
      buttonAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoSrc="http://img.b2bpic.net/free-vector/gradient-neon-gym-training-labels_23-2149609485.jpg"
      logoAlt="Dangal Gym Logo"
      logoText="Dangal Gym"
      copyrightText="© 2024 Dangal Gym. All rights reserved."
      socialLinks={[
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Film,
          href: "#",
          ariaLabel: "YouTube",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
