import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

export const socialLinks = {
  github: {
    url: 'https://github.com/hammadk-devv',
    icon: FaGithub,
    label: 'GitHub',
  },
  linkedin: {
    url: 'https://linkedin.com/in/hammad-khan-a8229a352',
    icon: FaLinkedin,
    label: 'LinkedIn',
  },
  email: {
    url: 'mailto:Hammadrx8@gmail.com',
    icon: FaEnvelope,
    label: 'Email',
  },
  phone: {
    url: 'tel:+923440939973',
    icon: FaPhone,
    label: 'Phone',
  },
};

export const socialLinksArray = Object.values(socialLinks);
