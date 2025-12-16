"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Star, Clock, ChefHat, Flame, Wine, Leaf, Award, Calendar, Instagram, Facebook, Twitter } from "lucide-react";

export default function RestaurantPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="medium"
      sizing="largeSizeExtraLargeSpacing"
      background="animatedGrid"
      cardStyle="inset"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Home", id: "home" },
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reservations", id: "contact" },
            { name: "Gallery", id: "gallery" }
          ]}
          brandName="Adam & Eva"
          bottomLeftText="Fine Dining Experience"
          bottomRightText="reservations@adameva.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Welcome to Adam & Eva"
          description="An exceptional culinary journey where tradition meets innovation. Experience fine dining at its finest with our award-winning Chef's creations."
          tag="Michelin Recommended"
          tagIcon={Star}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891680517-7p31sg9d.jpg"
          imageAlt="Adam & Eva Restaurant interior"
          frameStyle="card"
          buttons={[
            { text: "Reserve a Table", href: "contact" },
            { text: "View Menu", href: "menu" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Story"
          description="Adam & Eva was founded on the belief that dining is more than just eating—it's an experience. For over two decades, we've crafted memorable moments through impeccable cuisine, sophisticated ambiance, and genuine hospitality."
          tag="Since 2001"
          tagIcon={Clock}
          textboxLayout="default"
          useInvertedBackground="noInvert"
          imagePosition="right"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891682867-ailmnwd1.jpg"
          imageAlt="Chef Portrait"
          bulletPoints={[
            {
              title: "Contemporary European Cuisine",
              description: "Bold flavors inspired by seasonal ingredients and traditional techniques",
              icon: ChefHat
            },
            {
              title: "Intimate Ambiance",
              description: "Carefully curated atmosphere that encourages connection and celebration",
              icon: Flame
            },
            {
              title: "Expert Sommelier",
              description: "Handpicked wine selection paired perfectly with each course",
              icon: Wine
            },
            {
              title: "Sustainable Sourcing",
              description: "Local, organic ingredients supporting regional farmers and producers",
              icon: Leaf
            }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <FeatureCardTwentyOne
          title="Signature Specialties"
          description="Discover the dishes that have defined our culinary reputation and earned the praise of discerning diners."
          tag="Chef's Selection"
          tagIcon={Award}
          useInvertedBackground="noInvert"
          mediaPosition="left"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891684249-08jjkv3f.jpg"
          imageAlt="Signature Dish"
          accordionItems={[
            {
              id: "1",
              title: "Pan-Seared Diver Scallops",
              content: "Perfectly caramelized scallops served with seasonal truffle puree, microgreens, and a touch of aged balsamic. A masterpiece of simplicity and elegance that showcases the natural beauty of the ocean's finest."
            },
            {
              id: "2",
              title: "Grass-Fed Beef Tenderloin",
              content: "Aged to perfection and seared until golden, served with roasted root vegetables, bordelaise sauce, and crispy potato pavé. Complemented by our sommelier's wine selection."
            },
            {
              id: "3",
              title: "Chocolate Soufflé",
              content: "A theatrical finale featuring dark Valrhona chocolate, served with vanilla bean ice cream and berry coulis. Rise and fall perfectly at your table for an unforgettable sweet experience."
            }
          ]}
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardOne
          title="Our Menu"
          description="Explore our carefully curated selection of dishes crafted by our culinary team."
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
          containerStyle="default"
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "1",
              name: "Wild Mushroom Risotto",
              price: "$32",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891688112-ipgw8qoq.jpg",
              imageAlt: "Wild Mushroom Risotto"
            },
            {
              id: "2",
              name: "Atlantic Lobster",
              price: "$48",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891689042-fowld4jd.jpg",
              imageAlt: "Atlantic Lobster"
            },
            {
              id: "3",
              name: "Wagyu Ribeye",
              price: "$56",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891690301-sombu40n.jpg",
              imageAlt: "Wagyu Ribeye"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Adam & Eva exceeded every expectation. The cuisine was extraordinary, the service impeccable, and the atmosphere simply magical. We celebrated our anniversary here and it was truly unforgettable."
          rating={5}
          author="Margaret & James Powell"
          useInvertedBackground="noInvert"
          avatars={[
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891691283-qk43sqng.jpg",
              alt: "Guest 1"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891692619-4fy8oqaw.jpg",
              alt: "Guest 2"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891693588-fnkkjpx0.jpg",
              alt: "Guest 3"
            },
            {
              src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891694512-27jdyoii.jpg",
              alt: "Guest 4"
            }
          ]}
        />
      </div>

      <div id="recognition" data-section="recognition">
        <SocialProofOne
          title="Award-Winning Excellence"
          description="Recognized by industry leaders and discerning diners worldwide for our commitment to culinary perfection and hospitality."
          textboxLayout="default"
          useInvertedBackground="noInvert"
          speed={40}
          showCard={true}
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891697054-9s9jkm7f.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891698633-q5i884hh.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891699830-5pivl4zj.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891701381-qjaclu8z.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891702512-eu9kjsg0.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891703585-se37u85n.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891704830-nfc3xmoh.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891705991-haswdu9r.jpg"
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Reservations"
          tagIcon={Calendar}
          title="Reserve Your Experience"
          description="Secure your table at Adam & Eva and prepare for an unforgettable evening of culinary excellence. Our team looks forward to welcoming you."
          useInvertedBackground="noInvert"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765891695834-0cwnjkd1.jpg"
          imageAlt="Restaurant dining experience"
          mediaPosition="right"
          inputPlaceholder="Your email address"
          buttonText="Reserve Now"
          termsText="By reserving, you agree to our reservation policy. We look forward to hosting you."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Adam & Eva"
          copyrightText="© Adam & Eva Restaurant, 2024. All rights reserved."
          columns={[
            {
              title: "Restaurant",
              items: [
                { label: "About Us", href: "about" },
                { label: "Menu", href: "menu" },
                { label: "Reservations", href: "contact" },
                { label: "Private Events", href: "#" }
              ]
            },
            {
              title: "Information",
              items: [
                { label: "Hours", href: "#" },
                { label: "Location", href: "#" },
                { label: "Contact", href: "#" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Terms & Conditions", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Cookie Policy", href: "#" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}