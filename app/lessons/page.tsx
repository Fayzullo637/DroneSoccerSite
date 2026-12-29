'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import OurProjects from '@/components/OurProjects';
import { CallToAction, PageHero, SectionHead, SpeedLine } from '@/components/PageBlocks';
import { useT } from '@/components/I18n';

const courses = [
  {
    id: '1',
    title: 'General Drone Course',
    image: '/photos/jeonju-build.jpg',
    position: '60% 40%',
    subtitle: 'Assembly and Basic Principles',
    description: 'Learn the fundamentals of drone technology, assembly, and basic piloting skills. Perfect for absolute beginners.',
    duration: '4 weeks',
    level: 'Beginner',
    features: [
      'Drone anatomy and components',
      'Basic electronics and wiring',
      'Assembly and troubleshooting',
      'Flight safety fundamentals',
      'Basic piloting techniques',
      'Maintenance and care',
    ],
  },
  {
    id: '2',
    title: 'Drone Racing',
    image: '/photos/simulator.jpg',
    position: '70% 60%',
    subtitle: 'Advanced Piloting for Speed',
    description: 'Master high-speed piloting techniques and racing strategies. Take your flying skills to the next level.',
    duration: '6 weeks',
    level: 'Intermediate',
    features: [
      'Advanced flight dynamics',
      'Racing line optimization',
      'High-speed maneuvering',
      'FPV racing techniques',
      'Competition preparation',
      'Track analysis and strategy',
    ],
  },
  {
    id: '3',
    title: 'Drone Soccer - Class 40',
    image: '/photos/balls.jpg',
    position: '60% 60%',
    subtitle: 'Tactics and Piloting (40cm Drones)',
    description: 'Learn competitive drone soccer with larger 40cm drones. Focus on team tactics and strategic play.',
    duration: '8 weeks',
    level: 'Intermediate',
    features: [
      'Class 40 drone specifications',
      'Team formation and roles',
      'Offensive and defensive tactics',
      'Game strategy development',
      'Match analysis and review',
      'Tournament preparation',
    ],
  },
  {
    id: '4',
    title: 'Drone Soccer - Class 20',
    image: '/photos/match.jpg',
    position: '70% 30%',
    subtitle: 'Tactics and Piloting (20cm Drones)',
    description: 'Master agile play with compact 20cm drones. Focus on precision, speed, and advanced team coordination.',
    duration: '8 weeks',
    level: 'Advanced',
    features: [
      'Class 20 drone specifications',
      'Advanced agility techniques',
      'Precision maneuvering',
      'Fast-paced tactical plays',
      'Elite team coordination',
      'Professional competition prep',
    ],
  },
];

export default function Lessons() {
  const t = useT();
  const { data: session, status } = useSession();
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);

  useEffect(() => {
    if (session) {
      fetch('/api/purchases')
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setPurchasedIds(data.map((p: { courseId: string }) => p.courseId));
          }
        })
        .catch(() => {});
    }
  }, [session]);

  const myCourses = courses.filter((c) => purchasedIds.includes(c.id));
  const otherCourses = courses.filter((c) => !purchasedIds.includes(c.id));

  // The line under a course grows with its level
  const levelLine: Record<string, string> = { Beginner: 'w-1/3', Intermediate: 'w-2/3', Advanced: 'w-full' };

  const courseCard = (course: (typeof courses)[number], owned: boolean) => (
    <article key={course.id} className="flex flex-col">
      <Link
        href={`/lessons/${course.id}`}
        className="group relative block aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-lg bg-[#081B45] text-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary-blue"
      >
        <img
          src={course.image}
          alt=""
          loading="lazy"
          style={{ objectPosition: course.position }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081B45] via-[#081B45]/55 via-45% to-transparent" />
        {owned && <span className="absolute top-4 left-4 px-3 py-1.5 bg-green-700 font-bold rounded">{t("Purchased")}</span>}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <h3 className="font-orbitron text-2xl sm:text-3xl xl:text-4xl font-bold leading-tight">{t(course.title)}</h3>
          <p className="text-lg text-blue-50 mt-2">{t(course.subtitle)}</p>
        </div>
      </Link>
      <SpeedLine className={`mt-5 bg-[#E30F13] ${levelLine[course.level]}`} />
      <p className="mt-2 text-lg text-gray-700">
        <span className="font-bold text-gray-900">{t(course.level)}</span>, {t(course.duration)}
      </p>
      <p className="text-lg text-gray-700 leading-relaxed mt-4 mb-6">{t(course.description)}</p>
      <h4 className="font-bold text-gray-900 mb-3">{t("What You'll Learn")}</h4>
      <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-gray-700 list-disc pl-5 marker:text-[#E30F13] mb-7">
        {course.features.map((feature) => <li key={feature}>{t(feature)}</li>)}
      </ul>
      <Link href={`/lessons/${course.id}`} className="mt-auto self-start px-8 py-4 bg-primary-blue text-white font-bold rounded-lg hover:bg-blue-800 transition-colors">
        {owned ? t("Go to Course") : t("View Course")}
      </Link>
    </article>
  );

  return (
    <div className="pt-20">
      <PageHero
        title={t("Training Programs")}
        text={t("Professional drone courses for every skill level - from beginner to elite competitor")}
        image="/photos/turin-lesson.jpg"
        position="60% 40%"
      />

      {/* My Courses Section */}
      {status !== 'loading' && myCourses.length > 0 && (
        <section className="py-16 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHead title={t("My Courses")} />
            <div className="grid lg:grid-cols-2 gap-x-12 gap-y-20">{myCourses.map((course) => courseCard(course, true))}</div>
          </div>
        </section>
      )}

      {/* All Courses Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            title={myCourses.length > 0 ? t("Other Courses") : t("Our Courses")}
            text={t("Choose the perfect course to match your goals and skill level")}
          />
          {otherCourses.length === 0 ? (
            <p className="text-gray-600 text-lg">{t("You have enrolled in all available courses!")}</p>
          ) : (
            <div className="grid lg:grid-cols-2 gap-x-12 gap-y-20">{otherCourses.map((course) => courseCard(course, false))}</div>
          )}
        </div>
      </section>

      <OurProjects />

      <CallToAction
        title={t("Ready to Start Learning?")}
        text={t("Take the first step towards becoming a professional drone pilot")}
        href="/apply"
        button={t("Apply Now")}
      />
    </div>
  );
}
