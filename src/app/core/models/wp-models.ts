export interface WpPage {
  id: number;
  title: { rendered: string };
  slug: string;
  content: { rendered: string };
  acf: Record<string, unknown>;
}

export interface WpSchool {
  id: number;
  title: { rendered: string };
  slug: string;
  acf: {
    description: string;
    image: string;
    dean_name: string;
    dean_title: string;
    dean_subtitle: string;
    dean_salutation: string;
    dean_message: string;
    dean_image: string;
    hero_title_prefix: string;
    hero_title_highlight: string;
    hero_title_suffix: string;
    hero_description: string;
    hero_image: string;
    hero_pill_text: string;
    hero_pill_icon_url: string;
  };
}

export interface WpProgram {
  id: number;
  title: { rendered: string };
  content?: { rendered: string };
  acf: {
    school: number;
    category: 'certificate' | 'diploma' | 'undergraduate' | 'post_graduate';
    duration: string;
    mode: string;
    image: string;
  };
}

export interface WpTeamMember {
  id: number;
  title: { rendered: string };
  acf: {
    role: 'board_member' | 'chancellor' | 'pro_chancellor' | 'vice_chancellor';
    bio: string;
    image: string;
    hero_title_prefix?: string;
    hero_title_highlight?: string;
    profile_hero_image?: string;
    hero_description?: string;
    name_title?: string;
    leadership_message_title?: string;
    leadership_message?: string;
  };
}

export interface WpFaq {
  id: number;
  title: { rendered: string };
  acf: {
    question: string;
    answer: string;
    faq_category: string;
  };
}

export interface WpCampusLife {
  id: number;
  title: { rendered: string };
  acf: {
    description: string;
    image: string;
    category: 'overview' | 'internet' | 'mess' | 'accommodation' | 'culture';
    featured?: boolean;
  };
}

export interface WpGraduation {
  id: number;
  title: { rendered: string };
  menu_order: number;
  acf: {
    is_featured: boolean;
    date: string;
    description: string;
    image: string;
    hero_image: string;
    hero_pill_text: string;
    hero_title_prefix: string;
    hero_title_highlight: string;
    hero_description: string;
    content_title: string;
    content_body: string;
    content_image: string;
    download_text: string;
    download_url: string;
    video_url: string;
    stat_programs: string;
    stat_graduations: string;
    stat_honorary: string;
    stat_graduands: string;
  };
}

export interface WpShortCourse {
  id: number;
  title: { rendered: string };
  acf: {
    description: string;
    duration: string;
    mode: string;
    image: string;
  };
}

export interface WpNews {
  id: number;
  date: string;
  title: { rendered: string };
  acf: {
    image: string;
    description: string;
    category?: string;
    link_url?: string;
    featured?: boolean;
  };
}

export interface WpResearchActivity {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  menu_order: number;
  acf: {
    description: string;
    icon: string;
  };
}

export interface WpJournal {
  id: number;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  acf: {
    image: string;
    description: string;
    author_name: string;
    author_image: string;
    featured: boolean;
  };
}

export interface FormResponse {
  success: boolean;
  message: string;
}

export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApplicationPayload {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  gender: string;
}
