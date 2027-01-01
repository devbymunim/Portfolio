(function () {
  'use strict';

  var $ = function (q) { return document.querySelector(q); };
  var $$ = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  var d = document.documentElement;
  var page = document.body.getAttribute('data-page') || 'home';
  var rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. Bilingual Dictionary (Full EN & Natural Bangladeshi Bangla)
     ======================================================================== */
  var I18N = {
    bn: {
      skip_main: 'মূল কনটেন্টে যান',
      nav_about: 'পরিচিতি',
      nav_skills: 'দক্ষতা',
      nav_exp: 'অভিজ্ঞতা',
      nav_proj: 'প্রজেক্ট',
      nav_contact: 'যোগাযোগ',
      th_glass: 'গ্লাস',
      th_light: 'লাইট',
      th_dark: 'ডার্ক',
      os_tap: 'ট্যাপ করে দেখুন',
      hero_loc: 'বরিশাল, বাংলাদেশ',
      hero_role: 'লেকচারার',
      hero_dept: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ',
      hero_org: 'বরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)',
      hero_bio: 'আমি বরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)-এর সিএসই বিভাগের লেকচারার। ক্লাসরুমে পাঠদানের পাশাপাশি প্রোগ্রামিং, আইওটি প্রজেক্ট, গ্রাফিক ডিজাইন, ডিজিটাল স্ট্র্যাটেজি, আইটি সাপোর্ট এবং এআই-ভিত্তিক কাজে নিয়মিত যুক্ত আছি।',
      hero_cta1: 'কথা বলুন',
      hero_cta2: 'কাজগুলো দেখুন',
      ey_about: '০১ / পরিচিতি',
      about_h: 'আমার সম্পর্কে কিছু কথা',
      about_lede: 'বরিশালভিত্তিক শিক্ষক, প্রযুক্তিবিদ ও সমাধানমুখী চিন্তাবিদ।',
      about_p1: 'আমি বরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)-এর <strong>কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগের লেকচারার</strong>। পাশাপাশি একজন সিএসই গ্র্যাজুয়েট ও মাল্টি-ডিসিপ্লিনারি টেক প্রফেশনাল হিসেবে কাজ করছি <strong>সোশ্যাল মিডিয়া ম্যানেজমেন্ট</strong>, <strong>গ্রাফিক ডিজাইন</strong>, <strong>আইটি সাপোর্ট</strong>, <strong>অনলাইন ইনভেন্টরি ম্যানেজমেন্ট</strong>, <strong>প্রোগ্রামিং</strong> এবং <strong>আইওটি ডেভেলপমেন্ট</strong> নিয়ে।',
      about_p2: 'ক্লাসরুমে আমি <strong>কম্পিউটার সায়েন্স</strong>, <strong>এইচএসসি আইসিটি</strong> ও <strong>প্রোগ্রামিং</strong> পড়াই—যাতে শিক্ষার্থীরা শুধু মুখস্থ নয়, বরং বাস্তব উদাহরণ ও হাতে-কলমে অনুশীলনের মাধ্যমে বিষয়গুলো পরিষ্কারভাবে বুঝতে পারে। নিয়মিত ক্লাসের বাইরেও প্রোগ্রামিং ওয়ার্কশপ আয়োজন ও শিক্ষার্থীদের প্রজেক্ট মেন্টরিংয়ে যুক্ত থাকি।',
      about_p3: 'নতুন প্রযুক্তি, বিশেষ করে <strong>আর্টিফিশিয়াল ইন্টেলিজেন্স (AI)</strong> নিয়ে কাজ করতে ভালো লাগে। কীভাবে আধুনিক প্রযুক্তি ব্যবহার করে কাজের গতি বাড়ানো যায় এবং দৈনন্দিন সমস্যার কার্যকর সমাধান বের করা যায়—সেই চেষ্টাই সবসময় থাকে।',
      st_1: 'BITC-তে আয়োজিত প্রোগ্রামিং কনটেস্ট',
      st_2: 'বছর BITC ভলান্টিয়ার টিমের নেতৃত্ব',
      st_3: 'সেমিস্টার সিএসই ক্লাস রিপ্রেজেন্টেটিভ',
      st_4: 'উল্লেখযোগ্য প্রজেক্ট',
      ey_cap: '০২ / কাজের ক্ষেত্র',
      cap_h: 'আমি কী কী করি',
      cap_lede: 'যে সাতটি ক্ষেত্রে শিক্ষার্থী, টিম ও প্রজেক্টে সরাসরি অবদান রাখতে পারি।',
      c1_t: 'সোশ্যাল মিডিয়া ম্যানেজমেন্ট ও ডিজিটাল স্ট্র্যাটেজি',
      c1_p: 'পেজ পরিচালনা, কনটেন্ট পরিকল্পনা, কাস্টমার কমিউনিকেশন এবং ব্র্যান্ড গ্রোথের জন্য প্রোমোশনাল ক্যাম্পেইন।',
      ct1_1: 'কনটেন্ট স্ট্র্যাটেজি', ct1_2: 'ক্যাম্পেইন', ct1_3: 'গ্রোথ',
      c2_t: 'গ্রাফিক ডিজাইন ও ভিজ্যুয়াল কমিউনিকেশন',
      c2_p: 'Adobe Photoshop ও Illustrator দিয়ে পোস্টার, সোশ্যাল মিডিয়া ক্রিয়েটিভ, প্রোডাক্ট ভিজ্যুয়াল ও ডিজিটাল ডিজাইন।',
      ct2_3: 'ব্র্যান্ড ভিজ্যুয়াল',
      c3_t: 'সিএসই, এইচএসসি আইসিটি ও প্রোগ্রামিং পাঠদান',
      c3_p: 'কলেজ পর্যায়ে সিএসই লেকচারের পাশাপাশি এইচএসসি আইসিটি ও প্রোগ্রামিং শেখানো—বাস্তব উদাহরণ ও কনসেপ্ট ক্লিয়ার করার মাধ্যমে।',
      ct3_1: 'সিএসই লেকচার', ct3_2: 'এইচএসসি আইসিটি', ct3_3: 'মেন্টরিং',
      c4_t: 'আইটি সাপোর্ট',
      c4_p: 'হার্ডওয়্যার ডায়াগনস্টিকস, ওএস ডিপ্লয়মেন্ট ও রিকভারি, সিস্টেম অপটিমাইজেশন, পেরিফেরাল কনফিগারেশন ও ল্যান ট্রাবলশুটিং।',
      ct4_1: 'ডায়াগনস্টিকস', ct4_2: 'ওএস রিকভারি', ct4_3: 'ল্যান সেটআপ',
      c5_t: 'Google Workspace ও Microsoft Office প্রশিক্ষণ',
      c5_p: 'শিক্ষার্থী, শিক্ষক ও প্রতিষ্ঠানের জন্য হাতে-কলমে অফিস ও গুগল ওয়ার্কস্পেস ব্যবহারের প্রশিক্ষণ।',
      ct5_3: 'ওয়ার্কফ্লো',
      c6_t: 'আর্টিফিশিয়াল ইন্টেলিজেন্স ও স্মার্ট প্রোডাক্টিভিটি',
      c6_p: 'কনটেন্ট তৈরি, গবেষণা, ক্রিয়েটিভ ওয়ার্কফ্লো এবং দৈনন্দিন সমস্যা সমাধানে আধুনিক এআই টুলসের কার্যকর ব্যবহার।',
      ct6_1: 'এআই ওয়ার্কফ্লো', ct6_2: 'গবেষণা', ct6_3: 'অটোমেশন',
      c7_t: 'প্রোগ্রামিং, আরডুইনো ও আইওটি',
      c7_p: 'C, Python, ওয়েব টেকনোলজি, সেন্সর ও এমবেডেড সিস্টেম ব্যবহার করে বাস্তবসম্মত আইওটি ও সহায়ক প্রজেক্ট তৈরি।',
      ct7_2: 'ওয়েব ডেভেলপমেন্ট', ct7_3: 'আরডুইনো ও আইওটি',
      ey_sk: '০৩ / দক্ষতা',
      sk_h: 'দক্ষতা',
      sk_lede: 'প্রযুক্তি, ডিজাইন ও শিক্ষকতার যেসব বিষয়ে নিয়মিত কাজ করি।',
      s1_t: 'প্রোগ্রামিং ও ওয়েব', sk1_4: 'ওয়েব ডেভেলপমেন্ট',
      s2_t: 'আইওটি ও ইলেকট্রনিক্স', sk2_2: 'সেন্সর', sk2_3: 'এমবেডেড সিস্টেম', sk2_4: 'প্রোটোটাইপিং',
      s3_t: 'আইটি সাপোর্ট', sk3_1: 'ওএস ডিপ্লয়মেন্ট ও রিকভারি', sk3_2: 'সিস্টেম ডায়াগনস্টিকস', sk3_3: 'হার্ডওয়্যার অ্যাসেম্বলি', sk3_4: 'পেরিফেরাল ও ড্রাইভার সেটআপ',
      s4_t: 'নেটওয়ার্কিং ও সিকিউরিটি', sk4_1: 'ল্যান সেটআপ', sk4_2: 'রাউটার কনফিগারেশন', sk4_3: 'বেসিক সাইবার সিকিউরিটি', sk4_4: 'সোশ্যাল মিডিয়া সিকিউরিটি',
      s5_t: 'ডিজাইন ও প্রোডাক্টিভিটি',
      s6_t: 'আর্টিফিশিয়াল ইন্টেলিজেন্স', sk6_1: 'এআই টুলস', sk6_2: 'এআই প্রোডাক্টিভিটি', sk6_3: 'কনটেন্ট তৈরি', sk6_4: 'ক্রিয়েটিভ ওয়ার্কফ্লো',
      s7_t: 'শিক্ষকতা ও সফট স্কিল',
      sk_t1: 'লেকচারিং', sk_t2: 'সমস্যা সমাধান', sk_t3: 'যোগাযোগ দক্ষতা', sk_t4: 'নেতৃত্ব', sk_t5: 'মানিয়ে নেওয়ার ক্ষমতা', sk_t6: 'শিক্ষার্থী মেন্টরিং',
      ey_exp: '০৪ / অভিজ্ঞতা',
      exp_h: 'অভিজ্ঞতা',
      exp_lede: 'শিক্ষকতা, ফ্যাকাল্টি দায়িত্ব ও ডিজিটাল অপারেশন—নতুন থেকে পুরোনো ক্রমে।',
      e1_date: 'বর্তমান দায়িত্ব', e1_org: 'বরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)', e1_loc: 'বরিশাল · ফ্যাকাল্টি',
      e1_t: 'লেকচারার, কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ',
      e1_sum: 'সিএসই বিভাগে পাঠদান, ল্যাব পরিচালনা, প্রোগ্রামিং মেন্টরিং এবং বিভাগীয় অ্যাকাডেমিক কার্যক্রম।',
      e1_b1: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগের শিক্ষার্থীদের তাত্ত্বিক ও ব্যবহারিক ক্লাস পরিচালনা।',
      e1_b2: 'মৌলিক প্রোগ্রামিং, আইসিটি ফান্ডামেন্টালস ও সমস্যা সমাধানের দক্ষতা গঠনে দিকনির্দেশনা।',
      e1_b3: 'BITC-এর ওয়ার্কশপ, অ্যাকাডেমিক ইভেন্ট ও শিক্ষার্থীদের কারিগরি উদ্যোগে সহযোগিতা।',
      e2_date: 'জানুয়ারি ২০২৪ – বর্তমান', e2_org: 'A1 Gadgets', e2_loc: 'বরিশাল · অপারেশনস',
      e2_t: 'সোশ্যাল মিডিয়া ও অনলাইন স্টক ম্যানেজমেন্ট এক্সিকিউটিভ',
      e2_sum: 'ডিজিটাল অপারেশন, সোশ্যাল মিডিয়া, ক্রিয়েটিভ কনটেন্ট ও অনলাইন ইনভেন্টরি পরিচালনা।',
      e2_b1: 'অনলাইন স্টক, প্রোডাক্ট ইনভেন্টরি, IMEI রেকর্ড ও প্রোডাক্ট লিস্টিং ব্যবস্থাপনা।',
      e2_b2: 'ফেসবুক ও ইনস্টাগ্রাম পেজ পরিচালনা এবং অনলাইন কাস্টমারদের সাথে যোগাযোগ রক্ষা।',
      e2_b3: 'অনলাইন সেলস ও কাস্টমার এনগেজমেন্ট বাড়াতে সহায়তা।',
      e2_b4: 'Photoshop ও Illustrator দিয়ে প্রোডাক্ট ফটোগ্রাফি, পোস্টার ও সোশ্যাল ভিজ্যুয়াল তৈরি।',
      e2_b5: 'হার্ডওয়্যার ও সফটওয়্যার ট্রাবলশুটিং এবং দৈনন্দিন টেকনিক্যাল কাজে সহায়তা।',
      e3_date: '২০২৩ – বর্তমান', e3_org: 'বরিশাল', e3_loc: 'শিক্ষকতা ও ওয়ার্কশপ',
      e3_t: 'আইসিটি ও প্রোগ্রামিং ইন্সট্রাক্টর',
      e3_sum: 'বাস্তবমুখী উদাহরণের মাধ্যমে এইচএসসি আইসিটি ও প্রোগ্রামিংয়ের ভিত্তি তৈরি।',
      e3_b1: 'সহজ ও গুছানো পদ্ধতিতে এইচএসসি আইসিটির পাঠ পরিকল্পনা ও ক্লাস পরিচালনা।',
      e3_b2: 'জটিল টপিকগুলো সহজভাবে বুঝিয়ে শিক্ষার্থীদের শেখার আগ্রহ বাড়ানো।',
      e3_b3: 'হাতে-কলমে প্র্যাকটিসের মাধ্যমে প্রোগ্রামিংয়ের মৌলিক ধারণা মজবুত করা।',
      e3_b4: 'মার্চ ২০২৬-এ বরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)-এ C Programming ওয়ার্কশপ পরিচালনা।',
      ey_proj: '০৫ / প্রজেক্ট',
      proj_h: 'উল্লেখযোগ্য প্রজেক্ট',
      proj_home_lede: 'হার্ডওয়্যার প্রোটোটাইপ, ইন্টারঅ্যাক্টিভ লার্নিং টুল ও ওয়েব প্রজেক্টের চলমান প্রদর্শনী। বিস্তারিত ও লাইভ ডেমো দেখতে যেকোনো কার্ডে ক্লিক করুন।',
      proj_all_btn: 'সকল প্রজেক্ট দেখুন',
      pm_demo: 'লাইভ ডেমো',
      pm_app: 'ওয়েব অ্যাপ',
      pm_live: 'লাইভ সাইট',
      back_home: 'হোমে ফিরে যান',
      proj_page_ey: 'প্রজেক্ট আর্কাইভ',
      proj_page_h: 'সকল প্রজেক্ট ও লাইভ ডেমো',
      proj_lede: 'হার্ডওয়্যার প্রোটোটাইপ, ইন্টারঅ্যাক্টিভ লার্নিং টুল ও ওয়েব পেজ। বিস্তারিত ও ডেমো দেখতে যেকোনো কার্ডে ক্লিক করুন।',
      pf_all: 'সবগুলো',
      pf_iot: 'আইওটি ও রোবটিক্স',
      pf_web: 'ওয়েব অ্যাপ',
      pf_landing: 'ল্যান্ডিং পেজ',
      proj_empty: 'কোনো মিল পাওয়া যায়নি।',
      p1_cat: 'আইওটি · সহায়ক প্রযুক্তি', p1_t: 'Smart Blind Stick', p1_p: 'দৃষ্টিপ্রতিবন্ধীদের জন্য আরডুইনো-ভিত্তিক লাঠি, যা বাধা ও পানি শনাক্ত করে শব্দ ও ভাইব্রেশনে সতর্ক করে।',
      p1_d: 'দৃষ্টিপ্রতিবন্ধী মানুষদের নিরাপদ চলাচলে সহায়তা করার জন্য তৈরি। আল্ট্রাসনিক সেন্সর বিভিন্ন উচ্চতার বাধা এবং ওয়াটার সেন্সর রাস্তার পানি শনাক্ত করে শব্দ ও কম্পনের মাধ্যমে সতর্ক করে।',
      p1_b1: 'একাধিক স্তরে বাধা শনাক্তকরণ', p1_b2: 'রাস্তায় পানি শনাক্তকরণ', p1_b3: 'অডিও ও ভাইব্রেশন অ্যালার্ট', p1_b4: 'জরুরি সহায়তা জানানোর ব্যবস্থা',
      p1_tech: 'প্রযুক্তি: Arduino UNO R3, আল্ট্রাসনিক সেন্সর, ওয়াটার সেন্সর, বাজার, ভাইব্রেশন মোটর, Embedded C/C++',
      pt_ultra: 'আল্ট্রাসনিক', pt_water: 'ওয়াটার সেন্সর',
      vs_h: 'ভার্চুয়াল স্মার্ট স্টিক', vs_s: 'লাইভ ডেমো: বাধা যত কাছে আসবে, বিপ শব্দ তত দ্রুত হবে। শুনতে মেনুর স্পিকার আইকনটি চালু করুন।',
      p2_cat: 'রোবটিক্স · অটোমেশন', p2_t: 'Fire Fighting Robo Car', p2_p: 'স্বয়ংক্রিয় রোবট গাড়ি, যা আগুন শনাক্ত করে তার দিকে এগিয়ে যায় এবং পানির পাম্প দিয়ে নিভিয়ে ফেলে।',
      p2_d: 'সেন্সর, অটোমেশন ও এমবেডেড সিস্টেম একসাথে কীভাবে কাজ করে তার একটি বাস্তব প্রয়োগ—আগুন শনাক্ত হলে গাড়িটি নিজেই সেদিকে গিয়ে পানি স্প্রে করে আগুন নিভিয়ে দেয়।',
      p2_b1: 'আগুন শনাক্তকরণ', p2_b2: 'স্বয়ংক্রিয়ভাবে আগুনের দিকে অগ্রসর হওয়া', p2_b3: 'স্বয়ংক্রিয় পানি স্প্রে ও নির্বাপণ', p2_b4: 'সেন্সর-ভিত্তিক নিয়ন্ত্রণ ব্যবস্থা',
      p2_tech: 'প্রযুক্তি: Arduino, রোবটিক্স, ফ্লেম সেন্সর, অটোমেশন, ইলেকট্রনিক্স',
      pt_flame: 'ফ্লেম সেন্সর', pt_pump: 'ওয়াটার পাম্প', pt_robo: 'রোবটিক্স',
      vf_h: 'Fire Fighting Robo Car', vf_s: 'লাইভ ডেমো: গাড়িটি আগুন শনাক্ত করে সামনে এগিয়ে যায় এবং নিভে যাওয়া পর্যন্ত পানি স্প্রে করে।',
      vf_flow: 'ফ্লেম সেন্সর → এগিয়ে যাওয়া → পানি স্প্রে',
      p3_cat: 'ওয়েব অ্যাপ · শিক্ষা', p3_t: 'Practice Your ICT', p3_p: 'এইচএসসি শিক্ষার্থীদের জন্য ফ্রি ব্রাউজার ওয়ার্কস্পেস: লাইভ HTML, C প্রোগ্রামিং ও সংখ্যা পদ্ধতি রূপান্তর।',
      p3_d: 'কোনো অ্যাপ ইনস্টল করা ছাড়াই একাদশ-দ্বাদশ শ্রেণির শিক্ষার্থীরা সরাসরি ব্রাউজার থেকে প্র্যাকটিস করার জন্য তৈরি।',
      p3_b1: 'তাৎক্ষণিক প্রিভিউসহ লাইভ HTML প্র্যাকটিস', p3_b2: 'ওয়েবসাইটেই C প্রোগ্রামিং অনুশীলন', p3_b3: 'ভগ্নাংশসহ লাইভ সংখ্যা পদ্ধতি রূপান্তর', p3_btn: 'প্র্যাকটিস সাইট খুলুন',
      pt_conv: 'সংখ্যা রূপান্তর',
      p4_cat: 'ল্যান্ডিং পেজ · BITC', p4_t: 'HSC 2026 Reception', p4_p: 'BITC-তে ২০২৬ সালের এইচএসসি উত্তীর্ণদের সংবর্ধনা অনুষ্ঠানের রেজিস্ট্রেশন ল্যান্ডিং পেজ।',
      p4_d: 'বরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)-এর জন্য তৈরি রেজিস্ট্রেশন পেজ, যেখানে ২০২৬ সালের এইচএসসি উত্তীর্ণ শিক্ষার্থীরা সংবর্ধনা অনুষ্ঠানের জন্য নিবন্ধন করতে পারে।', p4_btn: 'পেজটি ভিজিট করুন',
      pt_resp: 'রেসপন্সিভ ওয়েব', pt_reg: 'রেজিস্ট্রেশন',
      ey_bg: '০৬ / পটভূমি', bg_h: 'নেতৃত্ব ও শিক্ষাগত পটভূমি', bg_lede: 'ক্যাম্পাস নেতৃত্ব, প্রাতিষ্ঠানিক শিক্ষা এবং ভাষাগত দক্ষতা।',
      b1_t: 'নেতৃত্ব ও সংগঠন', b1_1: 'সভাপতি, BITC প্রোগ্রামিং ক্লাব (২০২৫)', b1_2: '২০২৪, ২০২৫ ও ২০২৬ সালে BITC ভলান্টিয়ার টিমের নেতৃত্ব', b1_3: 'BITC-তে দুটি প্রোগ্রামিং কনটেস্ট আয়োজন', b1_4: 'ক্লাস রিপ্রেজেন্টেটিভ, সিএসই বিভাগ (১ম–৫ম সেমিস্টার)',
      b2_t: 'শিক্ষাগত যোগ্যতা', edu_deg: 'বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং', edu_uni: 'স্নাতক, জাতীয় বিশ্ববিদ্যালয়, বাংলাদেশ', edu_ses: 'সেশন ২০২০–২০২১',
      edu_hsc: 'এইচএসসি, বরিশাল সরকারি মডেল স্কুল অ্যান্ড কলেজ (২০২০)', edu_ssc: 'এসএসসি, পটুয়াখালী রেসিডেনশিয়াল স্কুল অ্যান্ড কলেজ (২০১৮)',
      b3_t: 'ভাষা ও আগ্রহ', lg_bn: 'বাংলা', lg_bn_l: 'মাতৃভাষা', lg_en: 'ইংরেজি', lg_en_l: 'পড়া, লেখা ও কথোপকথন',
      in_1: 'প্রযুক্তি ও উদ্ভাবন', in_2: 'AI প্রোডাক্টিভিটি', in_3: 'ফটোগ্রাফি', in_4: 'সৃজনশীল সমস্যা সমাধান', in_5: 'নতুন প্রযুক্তি',
      ey_ct: '০৭ / যোগাযোগ', ct_h: 'কোনো আইডিয়া বা প্রজেক্ট নিয়ে কথা বলতে চান?', ct_p: 'অ্যাকাডেমিক কোলাবোরেশন, আইসিটি ও প্রোগ্রামিং প্রশিক্ষণ, ক্রিয়েটিভ কাজ কিংবা ডিজিটাল ওয়ার্কফ্লো—যেকোনো বিষয়ে নির্দ্বিধায় যোগাযোগ করুন।',
      ct_btn: 'হোয়াটসঅ্যাপে কথা বলুন', ct_avail: 'ওয়ার্কশপ, পাঠদান ও ক্রিয়েটিভ প্রজেক্টের জন্য উন্মুক্ত', ct_copy: 'কপি',
      ft_name: 'M Nasrullah Munim', ft_role: 'লেকচারার, সিএসই বিভাগ, BITC · বরিশাল, বাংলাদেশ', ft_copy: '© ২০২৬ M Nasrullah Munim (devbymunim)। সর্বস্বত্ব সংরক্ষিত।'
    }
  };

  var TITLES = {
    home: {
      en: 'M Nasrullah Munim | Lecturer, Dept. of CSE at BITC',
      bn: 'এম নাসরুল্লাহ মুনিম | লেকচারার, সিএসই বিভাগ, BITC'
    },
    projects: {
      en: 'Projects | M Nasrullah Munim (devbymunim)',
      bn: 'প্রজেক্টসমূহ | এম নাসরুল্লাহ মুনিম (devbymunim)'
    }
  };

  var TY_WORDS = {
    en: ['Lecturer, Dept. of CSE at BITC', 'ICT & Programming Instructor', 'Digital & Social Media Strategist', 'Graphic Designer', 'IT Support Professional', 'AI & Productivity Specialist', 'Arduino & IoT Developer'],
    bn: ['লেকচারার, সিএসই বিভাগ, BITC', 'আইসিটি ও প্রোগ্রামিং ইন্সট্রাক্টর', 'ডিজিটাল ও সোশ্যাল মিডিয়া স্ট্র্যাটেজিস্ট', 'গ্রাফিক ডিজাইনার', 'আইটি সাপোর্ট প্রফেশনাল', 'এআই ও প্রোডাক্টিভিটি স্পেশালিস্ট', 'আরডুইনো ও আইওটি ডেভেলপার']
  };

  var CUR_LANG = 'en';
  try { if (localStorage.getItem('lang') === 'bn') CUR_LANG = 'bn'; } catch (e) {}

  var EN_TXT = {}, EN_HTML = {};
  $$('[data-i18n]').forEach(function (el) { EN_TXT[el.dataset.i18n] = el.textContent; });
  $$('[data-i18n-html]').forEach(function (el) { EN_HTML[el.dataset.i18nHtml] = el.innerHTML; });

  /* ========================================================================
     2. 3-Mode Theme System: Apple Liquid Glass (Default) | Light | Dark
     ======================================================================== */
  var VALID_THEMES = ['glass', 'light', 'dark'];
  var THEME_COLORS = { glass: '#C9E2FA', light: '#F4F6F4', dark: '#070E17' };
  var CUR_THEME = 'glass';
  try {
    var savedTh = sessionStorage.getItem('munim_theme_session');
    if (VALID_THEMES.indexOf(savedTh) >= 0) CUR_THEME = savedTh;
  } catch (e) {}

  function applyTheme(theme, silent) {
    if (VALID_THEMES.indexOf(theme) < 0) theme = 'glass';
    CUR_THEME = theme;
    d.setAttribute('data-theme', theme);
    var mtc = $('#metaThemeColor');
    if (mtc) mtc.setAttribute('content', THEME_COLORS[theme]);
    $$('.tbtn[data-set-theme]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-theme') === theme ? 'true' : 'false');
    });
    try { sessionStorage.setItem('munim_theme_session', theme); } catch (e) {}
    if (!silent && window._boltSayTheme) window._boltSayTheme(theme);
  }

  $$('.tbtn[data-set-theme]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(btn.getAttribute('data-set-theme'));
    });
  });
  applyTheme(CUR_THEME, true);

  /* ========================================================================
     3. Language Switcher (Applies across UI, Demos, Bolt & Terminal)
     ======================================================================== */
  function applyLang(l) {
    CUR_LANG = l;
    d.lang = l;
    document.title = (TITLES[page] && TITLES[page][l]) || TITLES.home.en;

    var lb = $('#langBtn');
    if (lb) {
      lb.textContent = l === 'bn' ? 'EN' : 'বাংলা';
      lb.setAttribute('aria-label', l === 'bn' ? 'Switch language to English' : 'বাংলা ভাষায় পরিবর্তন করুন');
    }

    $$('[data-i18n]').forEach(function (el) {
      var k = el.dataset.i18n;
      el.textContent = (l === 'bn' && I18N.bn[k]) ? I18N.bn[k] : (EN_TXT[k] || el.textContent);
    });
    $$('[data-i18n-html]').forEach(function (el) {
      var k = el.dataset.i18nHtml;
      el.innerHTML = (l === 'bn' && I18N.bn[k]) ? I18N.bn[k] : (EN_HTML[k] || el.innerHTML);
    });

    $$('.pr').forEach(function (card) {
      var lbl = card.querySelector('.pl-lbl');
      var open = card.classList.contains('open');
      if (lbl) lbl.textContent = l === 'bn' ? (open ? 'বন্ধ করুন' : 'বিস্তারিত') : (open ? 'Close' : 'Details');
    });

    var ps = $('#projSearch');
    if (ps) ps.placeholder = l === 'bn' ? 'প্রজেক্ট খুঁজুন...' : 'Search projects...';

    if (window._resetTy) window._resetTy();
    if (window._updStick) window._updStick();
    if (window._renderTerminalSuggestions) window._renderTerminalSuggestions();
    if (window._refreshNavIndicator) window._refreshNavIndicator();

    try { localStorage.setItem('lang', l); } catch (e) {}
  }

  var langBtn = $('#langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(CUR_LANG === 'en' ? 'bn' : 'en');
    });
  }

  /* ========================================================================
     4. Portrait Ripple & Scroll Progress + Reveal-Once + Complete Scroll-Spy
     ======================================================================== */
  var pic = $('#pic');
  if (pic) {
    pic.addEventListener('click', function () {
      var r = document.createElement('i');
      r.className = 'ring x';
      r.setAttribute('aria-hidden', 'true');
      r.addEventListener('animationend', function () { r.remove(); });
      pic.insertBefore(r, pic.firstChild);
    });
  }

  (function () {
    d.classList.add('js');
    var rv = $$('.sec-head,.about>div,.stat-card,.cap-card,.sk,.exp-row,.pr,.bg-card,.connect-card,.proj-toolbar,.proj-marquee-wrap,footer .wrap');
    var bar = $('#bar');
    var ticking = false;

    rv.forEach(function (e) {
      e.classList.add('rv');
      var i = [].indexOf.call(e.parentNode.children, e);
      e.style.setProperty('--d', (i % 4) * 0.055 + 's');
    });

    if ('IntersectionObserver' in window) {
      /* Reveal once — no reverse hide flicker */
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (x) {
          if (x.isIntersecting) {
            x.target.classList.add('in');
            io.unobserve(x.target);
          }
        });
      }, { rootMargin: '0px 0px -4% 0px' });
      rv.forEach(function (e) { io.observe(e); });

      /* Complete Scroll-Spy with section -> nav mapping so indicator never drops */
      if (page === 'home') {
        var links = $$('#nav ul a');
        var secMap = {
          about: '#about',
          capabilities: '#about',
          skills: '#skills',
          experience: '#experience',
          projects: '#projects',
          background: '#experience',
          contact: '#contact'
        };
        var so = new IntersectionObserver(function (entries) {
          entries.forEach(function (x) {
            if (x.isIntersecting) {
              var targetHref = secMap[x.target.id] || ('#' + x.target.id);
              links.forEach(function (a) {
                a.toggleAttribute('aria-current', a.getAttribute('href') === targetHref);
              });
            }
          });
        }, { rootMargin: '-38% 0px -52% 0px' });
        $$('section[id]').forEach(function (e) { so.observe(e); });
      }
    } else {
      rv.forEach(function (e) { e.classList.add('in'); });
    }

    function sc() {
      var s = window.scrollY;
      var h = d.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, s / h) : 0) + ')';
      if (!rm && pic && s < 900) pic.style.transform = 'translateY(' + (s * 0.05) + 'px)';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(sc); }
    }, { passive: true });
    sc();
  })();

  /* ========================================================================
     5. Floating Navbar Indicator & Mobile Menu
     ======================================================================== */
  (function () {
    var nav = $('#nav'), ul = $('#nav ul'), ind = $('#ind'), tb = $('.mb');
    if (!nav || !ul || !ind) return;

    function cur() { return ul.querySelector('[aria-current]'); }
    function mv(a) {
      if (!a || window.innerWidth <= 860) { ind.style.opacity = 0; return; }
      ind.style.opacity = 1;
      ind.style.width = a.offsetWidth + 'px';
      ind.style.transform = 'translateX(' + a.offsetLeft + 'px)';
    }
    window._refreshNavIndicator = function () { setTimeout(function () { mv(cur()); }, 30); };

    ul.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('mouseenter', function () { mv(a); });
      a.addEventListener('focus', function () { mv(a); });
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        if (tb) tb.setAttribute('aria-expanded', 'false');
      });
    });
    ul.addEventListener('mouseleave', function () { mv(cur()); });
    new MutationObserver(function () { mv(cur()); }).observe(ul, { attributes: true, subtree: true, attributeFilter: ['aria-current'] });
    window.addEventListener('resize', function () {
      nav.classList.remove('open');
      if (tb) tb.setAttribute('aria-expanded', 'false');
      mv(cur());
    });
    mv(cur());

    if (tb) {
      tb.addEventListener('click', function () {
        tb.setAttribute('aria-expanded', nav.classList.toggle('open'));
      });
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target)) {
          nav.classList.remove('open');
          tb.setAttribute('aria-expanded', 'false');
        }
      });
    }
  })();

  /* ========================================================================
     6. Hero Typing Animation (Home only)
     ======================================================================== */
  var ty = $('#ty');
  if (ty) {
    var wi = 0, ci = 0, de = false, tyT = null;
    function tickTy() {
      var W = TY_WORDS[CUR_LANG] || TY_WORDS.en;
      var w = W[wi % W.length];
      var t = de ? 28 : 68;
      ty.textContent = w.slice(0, ci);
      if (!de && ci >= w.length) { de = true; t = 1800; }
      else if (de && ci <= 0) { de = false; wi = (wi + 1) % W.length; t = 350; }
      else ci += de ? -1 : 1;
      tyT = setTimeout(tickTy, t);
    }
    window._resetTy = function () {
      clearTimeout(tyT);
      wi = 0; ci = 0; de = false;
      var W = TY_WORDS[CUR_LANG] || TY_WORDS.en;
      if (rm) ty.textContent = W[0];
      else { ty.textContent = ''; tyT = setTimeout(tickTy, 160); }
    };
    if (rm) ty.textContent = (TY_WORDS[CUR_LANG] || TY_WORDS.en)[0];
    else tyT = setTimeout(tickTy, 850);
  }

  /* ========================================================================
     7. Home Page Auto-Sliding Horizontal Project Marquee (Smooth + Controls)
     ======================================================================== */
  var projTrack = $('#projTrack');
  var projWrap = $('#projMarquee');
  if (projTrack && projWrap) {
    var origCards = [].slice.call(projTrack.children);
    /* Clone once for seamless infinite loop */
    origCards.forEach(function (card) {
      var clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('tabindex', '-1');
      projTrack.appendChild(clone);
    });

    var offset = 0;
    var speed = 38; /* px per second */
    var pausedUser = rm;
    var hovered = false;
    var dragging = false;
    var dragStartX = 0;
    var dragStartOffset = 0;
    var dragMoved = false;
    var lastTs = 0;

    function halfWidth() {
      return projTrack.scrollWidth / 2;
    }

    function wrapOffset(val) {
      var hw = halfWidth();
      if (hw <= 0) return 0;
      val = val % hw;
      if (val < 0) val += hw;
      return val;
    }

    function animateMarquee(ts) {
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      if (!pausedUser && !hovered && !dragging && !document.hidden) {
        offset = wrapOffset(offset + speed * dt);
        projTrack.style.transform = 'translate3d(' + (-offset.toFixed(2)) + 'px,0,0)';
      }
      requestAnimationFrame(animateMarquee);
    }
    requestAnimationFrame(animateMarquee);

    projWrap.addEventListener('mouseenter', function () { hovered = true; });
    projWrap.addEventListener('mouseleave', function () { hovered = false; });
    projWrap.addEventListener('focusin', function () { hovered = true; });
    projWrap.addEventListener('focusout', function () { hovered = false; });

    /* Touch swipe support for mobile */
    projWrap.addEventListener('touchstart', function (e) {
      if (!e.touches.length) return;
      dragging = true;
      dragMoved = false;
      dragStartX = e.touches[0].clientX;
      dragStartOffset = offset;
    }, { passive: true });

    projWrap.addEventListener('touchmove', function (e) {
      if (!dragging || !e.touches.length) return;
      var dx = dragStartX - e.touches[0].clientX;
      if (Math.abs(dx) > 8) dragMoved = true;
      offset = wrapOffset(dragStartOffset + dx);
      projTrack.style.transform = 'translate3d(' + (-offset.toFixed(2)) + 'px,0,0)';
    }, { passive: true });

    projWrap.addEventListener('touchend', function () { dragging = false; });
    projTrack.addEventListener('click', function (e) {
      if (dragMoved) { e.preventDefault(); dragMoved = false; }
    });

    function stepSlide(dir) {
      var cardW = (origCards[0] ? origCards[0].offsetWidth : 320) + 18;
      var start = offset;
      var target = start + dir * cardW;
      var t0 = performance.now();
      var dur = 360;
      (function anim(now) {
        var p = Math.min(1, (now - t0) / dur);
        var ease = 1 - Math.pow(1 - p, 3);
        offset = wrapOffset(start + (target - start) * ease);
        projTrack.style.transform = 'translate3d(' + (-offset.toFixed(2)) + 'px,0,0)';
        if (p < 1) requestAnimationFrame(anim);
      })(t0);
    }

    var btnPrev = $('#slidePrev'), btnNext = $('#slideNext'), btnPause = $('#slidePause');
    if (btnPrev) btnPrev.addEventListener('click', function () { stepSlide(-1); });
    if (btnNext) btnNext.addEventListener('click', function () { stepSlide(1); });
    if (btnPause) {
      function syncPauseUI() {
        btnPause.setAttribute('aria-pressed', pausedUser ? 'true' : 'false');
        var ip = btnPause.querySelector('.ico-pause'), il = btnPause.querySelector('.ico-play');
        if (ip) ip.hidden = pausedUser;
        if (il) il.hidden = !pausedUser;
      }
      syncPauseUI();
      btnPause.addEventListener('click', function () {
        pausedUser = !pausedUser;
        syncPauseUI();
      });
    }
  }

  /* ========================================================================
     8. Audio Engine (Web Audio API)
     ======================================================================== */
  var S = { on: false }, AC = null;
  function tone(f, t, v) {
    if (!S.on) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime;
      o.type = 'square';
      o.frequency.value = f;
      g.gain.setValueAtTime(v || 0.035, n);
      g.gain.exponentialRampToValueAtTime(0.0001, n + t);
      o.connect(g);
      g.connect(AC.destination);
      o.start();
      o.stop(n + t);
    } catch (e) {}
  }

  var soundBtn = $('#soundBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', function () {
      S.on = !S.on;
      soundBtn.setAttribute('aria-pressed', S.on ? 'true' : 'false');
      tone(660, 0.08);
      setTimeout(function () { tone(880, 0.1); }, 90);
      if (window._boltSay) {
        window._boltSay(
          CUR_LANG === 'bn'
            ? (S.on ? 'সাউন্ড চালু হয়েছে! প্রজেক্ট ডেমো ট্রাই করুন।' : 'সাউন্ড বন্ধ করা হয়েছে।')
            : (S.on ? 'Sound on! Try the Smart Stick demo in Projects.' : 'Shh. Sound off.'),
          3000
        );
      }
    });
  }

  /* ========================================================================
     9. Copy Helpers, Project Cards, Filter/Search & Live Interactive Demos
     ======================================================================== */
  function copyText(txt, cb) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(cb).catch(function () { fallbackCopy(txt, cb); });
    } else {
      fallbackCopy(txt, cb);
    }
  }
  function fallbackCopy(txt, cb) {
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  /* Email Copy */
  var cmb = $('#copyMailBtn');
  if (cmb) {
    cmb.addEventListener('click', function () {
      var em = cmb.getAttribute('data-email') || 'devbymunim@gmail.com';
      var badge = $('#cmBadge');
      copyText(em, function () {
        cmb.classList.add('copied');
        if (badge) badge.textContent = CUR_LANG === 'bn' ? 'কপি হয়েছে!' : 'Copied!';
        clearTimeout(cmb._t);
        cmb._t = setTimeout(function () {
          cmb.classList.remove('copied');
          if (badge) badge.textContent = CUR_LANG === 'bn' ? 'কপি' : 'Copy';
        }, 1600);
      });
    });
  }

  /* Smart Blind Stick Demo (Bug A2 Fixed: Instant start on card open + stop on close) */
  var sd = $('#sd'), ob = $('#ob'), ec = $('#ec'), led = $('#led'), rd = $('#rd'), st = $('#st'), vb = $('#vb');
  var stickTimer = null, stickInView = true;

  function iv(x) { return Math.round(200 + (x - 10) / 190 * 1000); }

  function updStick() {
    if (!sd || !ob || !ec || !st || !rd) return;
    var x = +sd.value;
    var px = 140 + (x - 10) / 190 * 460;
    ob.setAttribute('transform', 'translate(' + px + ' 0)');
    ec.setAttribute('x2', px);
    st.className = 'chip' + (x < 50 ? ' d' : x < 100 ? ' w' : '');
    var labelEn = x < 50 ? 'Danger' : x < 100 ? 'Caution' : 'Clear';
    var labelBn = x < 50 ? 'বিপদ' : x < 100 ? 'সতর্কতা' : 'নিরাপদ';
    st.textContent = CUR_LANG === 'bn' ? labelBn : labelEn;
    if (led) led.classList.toggle('dn', x < 50);
    if (vb) vb.classList.toggle('on', x < 50);
    var secVal = (iv(x) / 1000).toFixed(1);
    rd.textContent = CUR_LANG === 'bn'
      ? (x + ' সেমি · প্রতি ' + secVal + ' সে. পর বিপ')
      : (x + ' cm · beep every ' + secVal + ' s');
    sd.setAttribute('aria-valuetext', x + ' centimetres, ' + st.textContent);
  }
  window._updStick = updStick;

  function stopStick() {
    clearTimeout(stickTimer);
    stickTimer = null;
    if (led) led.classList.remove('on');
  }

  function tickStick() {
    if (!st || !st.closest('.pr.open') || !stickInView) {
      stopStick();
      return;
    }
    var x = +sd.value;
    if (led) {
      led.classList.add('on');
      setTimeout(function () { led.classList.remove('on'); }, 90);
    }
    tone(x < 50 ? 1100 : x < 100 ? 800 : 520, 0.07);
    stickTimer = setTimeout(tickStick, iv(x));
  }

  function syncStickDemo() {
    if (!st) return;
    if (st.closest('.pr.open') && stickInView) {
      if (!stickTimer) tickStick();
    } else {
      stopStick();
    }
  }

  if (sd) {
    sd.addEventListener('input', updStick);
    updStick();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        stickInView = entries[0].isIntersecting;
        syncStickDemo();
      }, { threshold: 0.1 }).observe($('#stick'));
    }
  }

  /* Fire Fighting Robo Car Live Bilingual Status */
  var fc = $('#fcar'), fs = $('#fst'), fl0 = '';
  if (fc && fs) {
    setInterval(function () {
      if (!fc.closest('.pr.open') || !fc.getAnimations) return;
      var a = fc.getAnimations()[0];
      if (!a) return;
      var p = (a.currentTime % 12000) / 12000;
      var state = p < 0.06
        ? { en: 'Scanning', bn: 'স্ক্যান করা হচ্ছে', cls: '' }
        : p < 0.5
        ? { en: 'Fire detected, driving in', bn: 'আগুন শনাক্ত, এগিয়ে যাচ্ছে', cls: 'd' }
        : p < 0.84
        ? { en: 'Spraying water', bn: 'পানি স্প্রে করা হচ্ছে', cls: 'w' }
        : { en: 'Fire out, returning', bn: 'আগুন নিভেছে, ফিরে আসছে', cls: '' };
      var txt = CUR_LANG === 'bn' ? state.bn : state.en;
      if (txt !== fl0) {
        fl0 = txt;
        fs.textContent = txt;
        fs.className = 'chip' + (state.cls ? ' ' + state.cls : '');
      }
    }, 250);
  }

  /* Expandable Project Cards (projects.html) */
  function setCardOpen(card, open) {
    card.classList.toggle('open', open);
    var ph = card.querySelector('.ph');
    if (ph) {
      ph.setAttribute('aria-expanded', open ? 'true' : 'false');
      var lbl = ph.querySelector('.pl-lbl');
      if (lbl) lbl.textContent = CUR_LANG === 'bn' ? (open ? 'বন্ধ করুন' : 'বিস্তারিত') : (open ? 'Close' : 'Details');
    }
    /* Immediately start/stop Smart Blind Stick demo when toggled */
    setTimeout(syncStickDemo, 40);
  }

  $$('.ph').forEach(function (b) {
    b.addEventListener('click', function () {
      var card = b.parentNode;
      var nextOpen = !card.classList.contains('open');
      setCardOpen(card, nextOpen);
      if (nextOpen && window._boltOnProjectOpen) {
        window._boltOnProjectOpen(card.id);
      }
    });
  });

  /* Individual project share link */
  $$('.pshare').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var hash = btn.getAttribute('data-share') || '';
      var url = location.href.split('#')[0] + hash;
      btn.setAttribute('data-tip', CUR_LANG === 'bn' ? 'কপি হয়েছে!' : 'Copied!');
      copyText(url, function () {
        btn.classList.add('copied');
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { btn.classList.remove('copied'); }, 1500);
      });
    });
  });

  function openProjectFromHash() {
    var h = location.hash;
    if (!h || h.indexOf('#project-') !== 0) return;
    var card = $(h);
    if (card && card.classList.contains('pr')) {
      setCardOpen(card, true);
      setTimeout(function () {
        card.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' });
      }, 140);
    }
  }
  window.addEventListener('hashchange', openProjectFromHash);
  openProjectFromHash();

  /* Projects Page Category Filter + Live Search */
  var filterPills = $$('.fpill');
  var projSearch = $('#projSearch');
  var projCards = $$('#projGrid .pr');
  var projEmpty = $('#projEmpty');
  var activeCat = 'all';

  function applyProjectFilters() {
    if (!projCards.length) return;
    var q = (projSearch ? projSearch.value : '').trim().toLowerCase();
    var shown = 0;
    projCards.forEach(function (card) {
      var cat = card.getAttribute('data-cat') || '';
      var catOk = activeCat === 'all' || cat === activeCat;
      var textOk = !q || card.textContent.toLowerCase().indexOf(q) >= 0;
      var vis = catOk && textOk;
      card.hidden = !vis;
      if (vis) shown++;
    });
    if (projEmpty) projEmpty.hidden = shown > 0;
  }

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      activeCat = pill.getAttribute('data-filter') || 'all';
      filterPills.forEach(function (p) {
        p.setAttribute('aria-pressed', p === pill ? 'true' : 'false');
      });
      applyProjectFilters();
    });
  });
  if (projSearch) projSearch.addEventListener('input', applyProjectFilters);

  /* ========================================================================
     10. Animated Stat Counters & Magnetic Buttons
     ======================================================================== */
  if ('IntersectionObserver' in window && !rm) {
    var statObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (!x.isIntersecting) return;
        statObs.unobserve(x.target);
        var b = x.target, n = +b.dataset.n, t0 = performance.now();
        (function f(t) {
          var p = Math.min(1, (t - t0) / 900);
          b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(f);
        })(t0);
      });
    }, { threshold: 0.6 });
    $$('.stats b').forEach(function (b) { statObs.observe(b); });
  }

  if (!rm && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.btn').forEach(function (b) {
      if (b.closest('.pr')) return;
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.translate = (e.clientX - r.left - r.width / 2) * 0.16 + 'px ' + (e.clientY - r.top - r.height / 2) * 0.24 + 'px';
      });
      b.addEventListener('mouseleave', function () { b.style.translate = ''; });
    });
  }

  /* ========================================================================
     11. Bolt Mascot (Bug A1 Fixed + Mobile Toggle C2 + Full Bilingual)
     ======================================================================== */
  var bolt = $('#bolt'), bs = $('#bs'), bt = bolt ? bolt.querySelector('.bt') : null;
  var boltToggleBtn = $('#boltToggleBtn');
  var boltVisible = window.innerWidth > 768;
  try {
    var savedBolt = localStorage.getItem('bolt_vis');
    if (savedBolt === '1') boltVisible = true;
    else if (savedBolt === '0') boltVisible = false;
  } catch (e) {}

  function syncBoltVis() {
    if (!bolt) return;
    bolt.classList.toggle('hidden-mascot', !boltVisible);
    if (boltToggleBtn) boltToggleBtn.setAttribute('aria-pressed', boltVisible ? 'true' : 'false');
  }
  syncBoltVis();

  if (boltToggleBtn) {
    boltToggleBtn.addEventListener('click', function () {
      boltVisible = !boltVisible;
      try { localStorage.setItem('bolt_vis', boltVisible ? '1' : '0'); } catch (e) {}
      syncBoltVis();
      if (boltVisible) {
        say(CUR_LANG === 'bn' ? 'হাই! আমি বোল্ট, আবার চলে এসেছি!' : 'Hey! Bolt is back online!', 3000);
      }
    });
  }

  var bT, lastSec = '', fi = 0;
  var R = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function say(t, ms) {
    if (!bs || !boltVisible) return;
    bs.textContent = t;
    bs.classList.add('on');
    clearTimeout(bT);
    bT = setTimeout(function () { bs.classList.remove('on'); }, ms || 4200);
  }
  window._boltSay = say;

  window._boltSayTheme = function (th) {
    var msg = {
      glass: { en: 'Apple Liquid Glass mode! Smooth & crystalline.', bn: 'লিকুইড গ্লাস মোড চালু হয়েছে!' },
      light: { en: 'Crisp Light mode! Clean and bright.', bn: 'লাইট মোড চালু হয়েছে!' },
      dark: { en: 'Midnight Dark mode! Sleek & easy on the eyes.', bn: 'মিডনাইট ডার্ক মোড চালু হয়েছে!' }
    };
    say((msg[th] && msg[th][CUR_LANG]) || msg.glass.en, 3000);
  };

  window._boltOnProjectOpen = function (id) {
    var map = {
      'project-smart-blind-stick': { en: 'Drag the slider: the closer the obstacle, the faster the beeps!', bn: 'স্লাইডারটি টেনে দেখুন: বাধা যত কাছে, বিপ তত দ্রুত!' },
      'project-fire-fighting-robo-car': { en: 'Watch the robot spot the flame and extinguish it!', bn: 'দেখুন রোবটটি কীভাবে আগুন শনাক্ত করে নিভিয়ে দেয়!' },
      'project-practice-your-ict': { en: 'Click Try Practice Site to open the standalone ICT workspace.', bn: 'প্র্যাকটিস সাইট খুলুন বাটনে ক্লিক করে সরাসরি অনুশীলন করুন।' },
      'project-hsc-2026-reception': { en: 'Visit Landing Page opens the live BITC event site.', bn: 'পেজটি ভিজিট করুন বাটনে ক্লিক করলে মূল সাইট খুলবে।' }
    };
    if (map[id]) say(map[id][CUR_LANG], 4600);
  };

  var hr = new Date().getHours();
  var gtEn = hr < 5 ? 'Still awake? Respect.' : hr < 12 ? 'Good morning!' : hr < 17 ? 'Good afternoon!' : hr < 21 ? 'Good evening!' : 'Working late? Same.';
  var gtBn = hr < 5 ? 'এত রাতেও জেগে আছেন!' : hr < 12 ? 'শুভ সকাল!' : hr < 17 ? 'শুভ দুপুর!' : hr < 21 ? 'শুভ সন্ধ্যা!' : 'রাত জেগে কাজ করছেন?';
  var vc = 0;
  try { vc = +localStorage.getItem('bv') || 0; localStorage.setItem('bv', vc + 1); } catch (e) {}

  var M = {
    en: {
      top: [gtEn + ' I’m Bolt, Munim’s pocket-sized sidekick.', vc ? 'Welcome back! I kept your spot warm.' : 'First time here? I’ll show you around.'],
      about: ['Meet the human behind the circuits: Lecturer in CSE at BITC.', 'Teaching, engineering and creativity, all in one person.'],
      skills: ['Seven skill areas, from C programming to IoT.', 'Clean, sharp, and hands-on.'],
      experience: ['Faculty role, operations and teaching — newest first.', 'Lecturer at BITC, A1 Gadgets ops, and ICT classroom.'],
      projects: ['Check the rolling showcase — click View All Projects for live demos!', 'Smart Blind Stick and Fire Fighting Robo Car have live demos on the Projects page.'],
      contact: ['Got an idea? Hit Chat on WhatsApp or copy the email.', 'Munim loves a good project or academic collaboration. Say hi!']
    },
    bn: {
      top: [gtBn + ' আমি বোল্ট, মুনিমের ছোট্ট রোবট সঙ্গী।', vc ? 'আবার স্বাগতম! আপনার জন্য অপেক্ষা করছিলাম।' : 'প্রথমবার এলেন? চলুন ঘুরে দেখি!'],
      about: ['সার্কিটের পেছনের মানুষটি: BITC-এর সিএসই বিভাগের লেকচারার।', 'শিক্ষকতা, ইঞ্জিনিয়ারিং ও ক্রিয়েটিভিটির দারুণ সমন্বয়।'],
      skills: ['সি প্রোগ্রামিং থেকে আইওটি—সাতটি মূল দক্ষতার ক্ষেত্র।', 'গোছানো ও বাস্তবমুখী দক্ষতা।'],
      experience: ['ফ্যাকাল্টি দায়িত্ব, অপারেশনস ও শিক্ষকতার অভিজ্ঞতা।', 'BITC-তে লেকচারার, A1 Gadgets এবং আইসিটি ইন্সট্রাক্টর।'],
      projects: ['প্রজেক্ট স্লাইডার দেখুন—লাইভ ডেমোর জন্য "সকল প্রজেক্ট দেখুন"-এ ক্লিক করুন!', 'প্রজেক্ট পেজে স্মার্ট স্টিক ও ফায়ার রোবটের লাইভ ডেমো আছে।'],
      contact: ['কোনো আইডিয়া আছে? হোয়াটসঅ্যাপে মেসেজ দিন বা ইমেইল কপি করুন।', 'প্রজেক্ট বা ওয়ার্কশপের জন্য নির্দ্বিধায় যোগাযোগ করুন!']
    }
  };

  var F = {
    en: [
      'Munim is a Lecturer in the Dept. of CSE at BITC, Barishal.',
      'He has taught HSC ICT and programming since 2023.',
      'He led the BITC Volunteer Team in 2024, 2025 and 2026.',
      'President of the BITC Programming Club in 2025. Not bad!',
      'He organised two programming contests at BITC.',
      'Five semesters as CSE class representative. Consistent!',
      'At A1 Gadgets he handles online stock, IMEI records and social media.',
      'Practice Your ICT now opens as its own standalone shareable web app!',
      'Try switching between Liquid Glass, Light, and Midnight Dark mode in the menu!',
      'Press Ctrl+K and type help. I live in Bolt OS too.',
      'Fun fact: an Arduino UNO R3 runs at 16 MHz.',
      'There are 10 kinds of people: those who get binary, and those who don’t.'
    ],
    bn: [
      'মুনিম বরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)-এর সিএসই বিভাগের লেকচারার।',
      '২০২৩ সাল থেকে তিনি এইচএসসি আইসিটি ও প্রোগ্রামিং শেখাচ্ছেন।',
      '২০২৪, ২০২৫ ও ২০২৬ সালে BITC ভলান্টিয়ার টিমের নেতৃত্ব দিয়েছেন।',
      '২০২৫ সালে BITC প্রোগ্রামিং ক্লাবের সভাপতি ছিলেন!',
      'BITC-তে দুটি প্রোগ্রামিং কনটেস্ট আয়োজন করেছেন।',
      'টানা ৫ সেমিস্টার সিএসই ক্লাস রিপ্রেজেন্টেটিভ ছিলেন!',
      'Practice Your ICT এখন আলাদা লিংক হিসেবে সরাসরি শেয়ার করা যায়!',
      'উপরের মেনু থেকে গ্লাস, লাইট ও ডার্ক মোড পরিবর্তন করে দেখুন!',
      'কিবোর্ডে Ctrl+K চাপলে Bolt OS টার্মিনাল খুলে যাবে।',
      'মজার তথ্য: একটি Arduino UNO R3 ১৬ মেগাহার্টজ গতিতে চলে!'
    ]
  };

  function talkElem(el, ty) {
    if (CUR_LANG === 'bn') {
      if (ty === 'name') return 'আমি বসের নামের ওপরে দাঁড়িয়ে আছি—এম নাসরুল্লাহ মুনিম!';
      if (ty === 'proj') return 'বিস্তারিত ও লাইভ ডেমো দেখতে কার্ডটি খুলুন!';
      if (ty === 'stat') return 'সংখ্যাগুলোই কাজের প্রমাণ দেয়!';
      return 'দারুণ জায়গা! স্ক্রল করে আরও দেখুন।';
    }
    if (ty === 'name') return 'Standing on the boss’s name: M Nasrullah Munim!';
    if (ty === 'proj') return 'Open this card to explore details and demos!';
    if (ty === 'stat') return 'Numbers don’t lie.';
    return 'Best seat in the house!';
  }

  if (bolt && bt) {
    var cx = 20, cy = window.innerHeight - 58, sy0 = 0, ai = false, mode = 'g', tg = null, arr = false;
    var wx = 20, vx = 0, vy = 0, gx = 20, gd = 1, pt = 0, nextAt = 3500, dwellEnd = 0, ls = 0, spoke = null, sbp = 0, seen = [], SP = 52;
    var tmEl = $('#tm');

    function gY() { return window.innerHeight - 58 - sbp; }
    function sbm() { sbp = parseFloat(getComputedStyle(bolt).getPropertyValue('--sb')) || 0; }
    sbm();
    window.addEventListener('resize', sbm);

    function trect(e) {
      var r = document.createRange();
      r.selectNodeContents(e);
      var a = [].slice.call(r.getClientRects()).filter(function (q) { return q.width > 1; });
      if (!a.length) return null;
      var f = a[0], l = f.left, rt = f.right;
      a.forEach(function (q) {
        if (Math.abs(q.top - f.top) < 8) { l = Math.min(l, q.left); rt = Math.max(rt, q.right); }
      });
      return rt - l >= 12 ? { left: l, right: rt, top: f.top, bottom: f.bottom, width: rt - l } : null;
    }

    var SEL = [['h1', 'name', 0], ['section h2', 'head', 0], ['.pr', 'proj', 1], ['.stat-card', 'stat', 1]];
    function geo(o) {
      var q = o.bk ? o.e.getBoundingClientRect() : trect(o.e);
      if (!q || q.width < 12) return null;
      var y = o.side === 'b' ? q.bottom - 52 : q.top - (o.bk ? 46 : 44);
      if (y < 120 || y > window.innerHeight - 70 || q.right < 20 || q.left > window.innerWidth - 20) return null;
      return { y: y, lo: Math.max(6, q.left), hi: Math.min(window.innerWidth - 50, q.right - 44) };
    }

    function pick() {
      var c;
      for (;;) {
        c = [];
        SEL.forEach(function (p) {
          $$(p[0]).forEach(function (e) {
            if (e.hidden || (tg && tg.e === e) || seen.indexOf(e) >= 0) return;
            if (e.classList.contains('rv') && !e.classList.contains('in')) return;
            var o = { e: e, ty: p[1], bk: p[2], side: p[2] && Math.random() < 0.4 ? 'b' : 't' };
            var g = geo(o);
            if (g) {
              o.s = Math.abs(g.y - cy) + Math.abs(Math.min(Math.max(cx, g.lo), g.hi) - cx) * 0.6;
              o.g = g;
              c.push(o);
            }
          });
        });
        if (c.length || !seen.length) break;
        seen = [];
      }
      if (!c.length) return false;
      c.sort(function (a, b) { return a.s - b.s; });
      var o = c[Math.floor(Math.random() * Math.min(3, c.length))], g = o.g;
      o.wd = 1; o.wrap = 0;
      if (cx >= g.lo && cx <= g.hi - 30) o.ex = cx;
      else { o.ex = g.lo; if (cx > g.lo) o.wrap = 1; }
      var room = g.hi - o.ex;
      o.walk = room > 12;
      o.stop = o.bk ? o.ex + Math.min(room, 140 + Math.random() * 260) : g.hi;
      seen.push(o.e);
      if (seen.length > 5) seen.shift();
      tg = o; arr = false; mode = 'p'; wx = cx;
      return true;
    }

    function cl(v, a, b) { return Math.min(Math.max(v, a), b); }
    window.addEventListener('scroll', function () { ls = performance.now(); }, { passive: true });

    function fr(t) {
      var dt = Math.min(0.05, (t - pt) / 1000 || 0.016);
      pt = t;
      if (!boltVisible || document.hidden) { requestAnimationFrame(fr); return; }

      var W = window.innerWidth, tx, ty, g = null, walking = false, can = (!tmEl || tmEl.hidden);
      if (rm) {
        var h = d.scrollHeight - window.innerHeight;
        var pr = h > 0 ? cl(window.scrollY / h, 0, 1) : 0;
        cx = pr * (W - 44);
        cy = gY();
        bolt.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
        bs.classList.toggle('a', cx < 110);
        bs.classList.toggle('z', cx > W - 170);
        requestAnimationFrame(fr);
        return;
      }

      if (tg) {
        g = geo(tg);
        if (!g) { tg = null; mode = 'g'; gx = cx; arr = false; nextAt = t + 350; }
      }
      if (tg) {
        var ex = g.hi - g.lo < 8 ? (g.lo + g.hi) / 2 : cl(tg.ex, g.lo, g.hi);
        if (!arr) {
          if (tg.wrap) { tx = W + 60; ty = cy; if (cx >= W + 40) { cx = -60; cy = g.y; tg.wrap = 0; } }
          else { tx = ex; ty = g.y; }
        } else {
          if (tg.walk) {
            wx += tg.wd * SP * dt;
            var stopX = cl(tg.stop, g.lo, g.hi);
            if ((tg.wd > 0 && wx >= stopX) || (tg.wd < 0 && wx <= stopX)) {
              wx = stopX; tg.walk = false; dwellEnd = t + 14000 + Math.random() * 4000;
            }
          }
          wx = cl(wx, g.lo, g.hi);
          tx = wx; ty = g.y; walking = tg.walk;
        }
      } else {
        if (arr) {
          gx += 18 * dt;
          if (gx > W + 4) { gx = -48; cx = -48; }
        }
        tx = gx; ty = gY(); walking = true;
      }

      var ddx = tx - cx, ddy = ty - cy, dist = Math.sqrt(ddx * ddx + ddy * ddy);
      if (arr || dist < 3) {
        if (!arr) {
          arr = true; vx = vy = 0; sy0 = window.scrollY;
          if (tg) {
            wx = tx;
            if (!tg.walk) dwellEnd = t + 14000;
            if (spoke !== tg.e) { spoke = tg.e; say(talkElem(tg.e, tg.ty), 4800); }
          }
        }
        cx = tx; cy = ty;
      } else {
        var sp = Math.min(260, 50 + dist * 2.2), stp = Math.min(dist, sp * dt);
        vx = ddx / dist * sp; vy = ddy / dist * sp;
        cx += ddx / dist * stp; cy += ddy / dist * stp;
      }

      if (!arr && Math.abs(ddy) > 90) ai = true;
      else if (arr || Math.abs(ddy) < 40) ai = false;

      bolt.classList.toggle('air', ai);
      bolt.classList.toggle('walk', !ai && (arr ? walking : true));
      if (arr && walking) bolt.classList.toggle('fl', (tg ? tg.wd : gd) < 0);
      else if (Math.abs(vx) > 40) bolt.classList.toggle('fl', vx < 0);

      bolt.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      bs.classList.toggle('a', cx < 110);
      bs.classList.toggle('z', cx > W - 170);

      /* FIXED BUG A1: nextAt = t + 1500 instead of hardcoded 1500 */
      if (can && t - ls > 400) {
        var mv = Math.abs(window.scrollY - sy0) > 80;
        if (tg) {
          if (arr && (mv || (!tg.walk && t > dwellEnd)) && !pick()) {
            if (mv) sy0 = window.scrollY;
            else { tg = null; mode = 'g'; gx = cx; arr = false; nextAt = t + 1500; }
          }
        } else if ((arr && mv) || t > nextAt) {
          if (!pick()) {
            nextAt = t + 1500;
            sy0 = window.scrollY;
          }
        }
      }
      requestAnimationFrame(fr);
    }

    cy = gY();
    setTimeout(function () {
      var list = (M[CUR_LANG] && M[CUR_LANG].top) || M.en.top;
      say(R(list), 4600);
    }, 600);
    requestAnimationFrame(fr);

    if ('IntersectionObserver' in window && page === 'home') {
      var bo = new IntersectionObserver(function (entries) {
        entries.forEach(function (x) {
          if (x.isIntersecting && window.scrollY >= 60 && mode === 'g' && lastSec !== x.target.id) {
            lastSec = x.target.id;
            var dict = M[CUR_LANG] || M.en;
            if (dict[lastSec]) say(R(dict[lastSec]));
          }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['about', 'skills', 'experience', 'projects', 'contact'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) bo.observe(el);
      });
    }

    bt.addEventListener('click', function () {
      tone(520, 0.07);
      setTimeout(function () { tone(780, 0.09); }, 80);
      bolt.classList.add('hop');
      nextAt = Math.max(nextAt, pt + 6000);
      dwellEnd = Math.max(dwellEnd, pt + 6000);
      var facts = F[CUR_LANG] || F.en;
      say(facts[fi++ % facts.length], 4600);
    });
    bolt.addEventListener('animationend', function (e) {
      if (e.animationName === 'hop') bolt.classList.remove('hop');
    });
  }

  /* ========================================================================
     12. Bolt OS Terminal (Full Bilingual + 3-Theme Control + Multi-Page Nav)
     ======================================================================== */
  var tm = $('#tm'), to = $('#to'), ti = $('#ti'), hs = $('#hs');
  if (tm && to && ti && hs) {
    var H = [], hi = 0, pv = null;

    function out(txt, cls) {
      var e = document.createElement('div');
      if (cls) e.className = cls;
      e.textContent = txt;
      to.appendChild(e);
      to.scrollTop = to.scrollHeight;
    }

    function openT() {
      pv = document.activeElement;
      tm.hidden = false;
      var fine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
      if (!to.children.length) {
        out(CUR_LANG === 'bn'
          ? 'Bolt OS-এ স্বাগতম 👋\nনিচের যেকোনো বাটনে ট্যাপ করুন অথবা কমান্ড লিখুন (যেমন: help)।'
          : 'Welcome to Bolt OS 👋\nTap any button below to explore, no typing needed.\nOr type a command. Try: help');
      }
      if (fine) ti.focus();
    }

    function closeT() {
      tm.hidden = true;
      if (pv && pv.focus) pv.focus();
    }

    function go(name) {
      if (name === 'stick' || name === 'fire' || name === 'ict') {
        var projHash = name === 'stick' ? '#project-smart-blind-stick' : name === 'fire' ? '#project-fire-fighting-robo-car' : '#project-practice-your-ict';
        if (page !== 'projects') {
          location.href = 'projects.html' + projHash;
          return true;
        }
        closeT();
        var card = $(projHash);
        if (card) {
          setCardOpen(card, true);
          setTimeout(function () { card.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' }); }, 160);
          return true;
        }
      }
      if (name === 'projects' && page !== 'projects') {
        location.href = 'projects.html';
        return true;
      }
      var el = document.getElementById(name);
      if (!el) {
        if (page !== 'home') { location.href = 'index.html#' + name; return true; }
        return false;
      }
      closeT();
      el.scrollIntoView({ behavior: rm ? 'auto' : 'smooth' });
      return true;
    }

    var HS_DATA = {
      en: [
        ['help', 'all commands'],
        ['whoami', 'who Munim is'],
        ['projects', 'all projects page'],
        ['open stick', 'blind stick live demo'],
        ['open fire', 'fire robot live demo'],
        ['theme glass', 'Apple Liquid Glass mode'],
        ['theme dark', 'Midnight Dark mode'],
        ['theme light', 'Crisp Light mode'],
        ['lang', 'switch Bangla / English'],
        ['sound', 'sound on / off'],
        ['contact', 'email and links'],
        ['bolt', 'a fun fact from Bolt']
      ],
      bn: [
        ['help', 'সব কমান্ড দেখুন'],
        ['whoami', 'মুনিম পরিচিতি'],
        ['projects', 'সব প্রজেক্ট পেজ'],
        ['open stick', 'স্মার্ট স্টিক লাইভ ডেমো'],
        ['open fire', 'ফায়ার রোবট লাইভ ডেমো'],
        ['theme glass', 'লিকুইড গ্লাস মোড'],
        ['theme dark', 'মিডনাইট ডার্ক মোড'],
        ['theme light', 'লাইট মোড'],
        ['lang', 'বাংলা / ইংরেজি বদলান'],
        ['sound', 'সাউন্ড চালু / বন্ধ'],
        ['contact', 'ইমেইল ও লিংকসমূহ'],
        ['bolt', 'বোল্টের মজার তথ্য']
      ]
    };

    function renderTerminalSuggestions() {
      var list = HS_DATA[CUR_LANG] || HS_DATA.en;
      hs.innerHTML = '';
      list.forEach(function (h) {
        var b = document.createElement('button');
        b.type = 'button';
        b.dataset.c = h[0];
        var bold = document.createElement('b');
        bold.textContent = h[0];
        var ital = document.createElement('i');
        ital.textContent = '→ ' + h[1];
        b.appendChild(bold);
        b.appendChild(ital);
        b.addEventListener('click', function () {
          run(h[0]);
          if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) ti.focus();
        });
        hs.appendChild(b);
      });
      ti.placeholder = CUR_LANG === 'bn' ? 'কমান্ড লিখুন, যেমন: help' : 'type a command, e.g. help';
    }
    window._renderTerminalSuggestions = renderTerminalSuggestions;

    function run(raw) {
      var v = raw.trim();
      out('$ ' + v, 'c');
      if (!v) return;
      H.push(v);
      hi = H.length;
      var a = v.split(/\s+/), k = a[0].toLowerCase();
      var bn = CUR_LANG === 'bn';

      if (k === 'clear') { to.textContent = ''; return; }
      if (k === 'exit') { closeT(); return; }
      if (k === 'help') {
        out(bn
          ? 'কমান্ড লিখে Enter চাপুন অথবা নিচের বাটনে ট্যাপ করুন:\n\nwhoami            মুনিম পরিচিতি\nprojects          প্রজেক্ট পেজ খুলুন\nopen <নাম>        যান: about skills experience projects stick fire contact\ntheme [mode]      glass / light / dark মোড পরিবর্তন\nlang              বাংলা / ইংরেজি পরিবর্তন\nsound             সাউন্ড চালু / বন্ধ\ncontact           ইমেইল, গিটহাব ও লিংকডইন\nbolt              বোল্টের মজার তথ্য\nclear / exit      স্ক্রিন পরিষ্কার বা বন্ধ'
          : 'Type a command and press Enter, or tap a suggestion below:\n\nwhoami            who Munim is\nprojects          open Projects archive page\nopen <name>       jump to: about skills experience projects stick fire contact\ntheme [mode]      switch glass / light / dark\nlang              switch Bangla / English\nsound             sound on / off\ncontact           email, GitHub, LinkedIn\nbolt              a fun fact from Bolt\nclear / exit      clear screen or close');
        return;
      }
      if (k === 'whoami') {
        out(bn
          ? 'এম নাসরুল্লাহ মুনিম (devbymunim)\nলেকচারার, কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ\nবরিশাল ইনফরমেশন টেকনোলজি কলেজ (BITC)\nআরডুইনো/আইওটি ডেভেলপার · গ্রাফিক ডিজাইনার · বরিশাল, বাংলাদেশ'
          : 'M Nasrullah Munim (devbymunim)\nLecturer, Department of Computer Science and Engineering\nBarisal Information Technology College (BITC)\nArduino/IoT developer · Graphic designer · Barishal, Bangladesh');
        return;
      }
      if (k === 'contact') {
        out('Email:    devbymunim@gmail.com\nGitHub:   github.com/devbymunim\nLinkedIn: linkedin.com/in/devbymunim\nWebsite:  devbymunim.com');
        return;
      }
      if (k === 'projects') { go('projects'); return; }
      if (k === 'theme') {
        var req = a[1] && a[1].toLowerCase();
        var next = VALID_THEMES.indexOf(req) >= 0 ? req : VALID_THEMES[(VALID_THEMES.indexOf(CUR_THEME) + 1) % VALID_THEMES.length];
        applyTheme(next);
        out(bn ? ('থিম পরিবর্তন হয়েছে: ' + next) : ('Theme switched to: ' + next));
        return;
      }
      if (k === 'lang') {
        applyLang(CUR_LANG === 'en' ? 'bn' : 'en');
        out(CUR_LANG === 'bn' ? 'ভাষা বাংলায় পরিবর্তন হয়েছে।' : 'Language switched to English.');
        return;
      }
      if (k === 'sound') {
        if (soundBtn) soundBtn.click();
        out(bn ? ('সাউন্ড ' + (S.on ? 'চালু' : 'বন্ধ') + '।') : ('Sound ' + (S.on ? 'on' : 'off') + '.'));
        return;
      }
      if (k === 'bolt') {
        if (!boltVisible && boltToggleBtn) boltToggleBtn.click();
        if (bt) bt.click();
        out(bn ? 'বিপ বূপ! রোবটকে দেখুন।' : 'Beep boop!');
        return;
      }
      if (/^(hi|hello|hey|salam)$/.test(k)) {
        out(bn ? 'সালাম! নিচের বাটনে ট্যাপ করুন অথবা help লিখুন।' : 'Hello! Tap a button below, or type help.');
        return;
      }
      if (k === 'sudo') {
        out(bn ? 'দারুণ চেষ্টা! বোল্ট অনুমতি দেয়নি।' : 'Nice try. Bolt says no.');
        return;
      }
      if (k === 'open' || k === 'cd') {
        if (!(a[1] && go(a[1].replace('/', '')))) {
          out('Usage: open about|skills|experience|projects|stick|fire|contact');
        }
        return;
      }
      out(bn ? ('"' + k + '" কমান্ডটি চেনা যায়নি। help লিখুন।') : ('Unknown command "' + k + '". Type help or tap a suggestion.'));
    }

    var osb = $('#osb'), tx = $('#tx');
    if (osb) osb.addEventListener('click', openT);
    if (tx) tx.addEventListener('click', closeT);
    tm.addEventListener('click', function (e) { if (e.target === tm) closeT(); });

    ti.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { run(ti.value); ti.value = ''; }
      else if (e.key === 'ArrowUp' && H.length) { e.preventDefault(); hi = Math.max(0, hi - 1); ti.value = H[hi]; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(H.length, hi + 1); ti.value = H[hi] || ''; }
    });

    ti.addEventListener('input', function () {
      var v = ti.value.trim().toLowerCase();
      [].forEach.call(hs.children, function (b) {
        b.hidden = !!v && b.dataset.c.indexOf(v) !== 0;
      });
    });

    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        tm.hidden ? openT() : closeT();
      } else if (e.key === 'Escape' && !tm.hidden) {
        closeT();
      } else if (e.key === '/' && !typing && tm.hidden) {
        e.preventDefault();
        openT();
      }
    });

    if (osb) {
      var peek = function () {
        if (!tm.hidden) return;
        osb.classList.add('pk');
        setTimeout(function () { osb.classList.remove('pk'); }, 3000);
      };
      setTimeout(peek, 5500);
    }
  }

  /* Final initial language application */
  applyLang(CUR_LANG);
})();
