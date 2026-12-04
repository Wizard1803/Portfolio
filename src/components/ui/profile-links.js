import { Mail, Flag, Box, BookOpen } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { contactLinks } from '../../data/portfolio-content';

const PROFILE_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    ariaLabel: 'GitHub Profile',
    href: contactLinks.github,
    icon: GithubIcon,
    external: true,
    hero: true,
    contact: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    ariaLabel: 'LinkedIn Profile',
    href: contactLinks.linkedin,
    icon: LinkedinIcon,
    external: true,
    hero: true,
    contact: true,
  },
  {
    id: 'email',
    label: 'Email',
    ariaLabel: 'Send Email',
    href: contactLinks.email,
    icon: Mail,
    external: false,
    hero: true,
    contact: false,
  },
  {
    id: 'tryhackme',
    label: 'TryHackMe',
    ariaLabel: 'TryHackMe Profile',
    href: contactLinks.tryhackme,
    icon: Flag,
    external: true,
    hero: false,
    contact: true,
  },
  {
    id: 'hackthebox',
    label: 'HackTheBox',
    ariaLabel: 'HackTheBox Profile',
    href: contactLinks.hackthebox,
    icon: Box,
    external: true,
    hero: false,
    contact: true,
  },
  {
    id: 'blog',
    label: 'Blog',
    ariaLabel: 'Hashnode Blog',
    href: contactLinks.blog,
    icon: BookOpen,
    external: true,
    hero: false,
    contact: true,
  },
];

/**
 * Returns non-empty profile link descriptors for a placement ('hero' | 'contact').
 */
export function getProfileLinks(placement) {
  return PROFILE_LINKS.filter((profile) => Boolean(profile.href) && Boolean(profile[placement]));
}
