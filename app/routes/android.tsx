import { Form, Link, data } from "react-router";
import { useEffect, useState } from "react";
import type { Route } from "./+types/android";
import { db } from "~/db";
import {
  courses,
  categories,
  users,
  modules,
  lessons,
  enrollments,
  lessonProgress,
  CourseStatus,
  LessonProgressStatus,
} from "~/db/schema";
import { and, asc, desc, eq, like, or, sql } from "drizzle-orm";
import {
  ArrowLeft,
  BatteryFull,
  BookOpen,
  Bell,
  ChevronRight,
  CirclePlay,
  Compass,
  GraduationCap,
  House,
  Search,
  Settings,
  Signal,
  User,
  Wifi,
} from "lucide-react";
import { CourseImage } from "~/components/course-image";
import { UserAvatar } from "~/components/user-avatar";
import { getCurrentUserId } from "~/lib/session";
import { resolveCountry } from "~/lib/country.server";
import { calculatePppPrice } from "~/lib/ppp";
import { cn, formatDuration, formatPrice } from "~/lib/utils";
import {
  ANDROID_SCREENS,
  AndroidScreen,
  androidMockupHref,
  formatStatusBarTime,
  greetingFor,
  parseAndroidMockupState,
  progressPercent,
} from "~/lib/android-mockup";

export function meta() {
  return [
    { title: "Cadence for Android — Mockup" },
    { name: "theme-color", content: "#f7f2fa" },
  ];
}

// ─── Data ───

function getPublishedCourses(search: string | undefined) {
  const conditions = [eq(courses.status, CourseStatus.Published)];
  if (search) {
    const term = `%${search}%`;
    const match = or(
      like(courses.title, term),
      like(courses.description, term)
    );
    if (match) conditions.push(match);
  }

  return db
    .select({
      id: courses.id,
      title: courses.title,
      slug: courses.slug,
      description: courses.description,
      coverImageUrl: courses.coverImageUrl,
      price: courses.price,
      pppEnabled: courses.pppEnabled,
      instructorName: users.name,
      categoryName: categories.name,
    })
    .from(courses)
    .innerJoin(users, eq(courses.instructorId, users.id))
    .innerJoin(categories, eq(courses.categoryId, categories.id))
    .where(and(...conditions))
    .orderBy(desc(courses.createdAt))
    .limit(20)
    .all();
}

function getLessonCountsByCourse() {
  const rows = db
    .select({
      courseId: modules.courseId,
      count: sql<number>`count(${lessons.id})`,
    })
    .from(modules)
    .innerJoin(lessons, eq(lessons.moduleId, modules.id))
    .groupBy(modules.courseId)
    .all();
  return new Map(rows.map((r) => [r.courseId, r.count]));
}

function getCompletedCountsByCourse(userId: number) {
  const rows = db
    .select({
      courseId: modules.courseId,
      count: sql<number>`count(${lessonProgress.id})`,
    })
    .from(lessonProgress)
    .innerJoin(lessons, eq(lessonProgress.lessonId, lessons.id))
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .where(
      and(
        eq(lessonProgress.userId, userId),
        eq(lessonProgress.status, LessonProgressStatus.Completed)
      )
    )
    .groupBy(modules.courseId)
    .all();
  return new Map(rows.map((r) => [r.courseId, r.count]));
}

function getEnrolledCourses(userId: number) {
  return db
    .select({
      courseId: courses.id,
      title: courses.title,
      slug: courses.slug,
      coverImageUrl: courses.coverImageUrl,
      instructorName: users.name,
      enrolledAt: enrollments.enrolledAt,
    })
    .from(enrollments)
    .innerJoin(courses, eq(enrollments.courseId, courses.id))
    .innerJoin(users, eq(courses.instructorId, users.id))
    .where(eq(enrollments.userId, userId))
    .orderBy(desc(enrollments.enrolledAt))
    .all();
}

function getCourseDetail(slug: string) {
  const course = db
    .select({
      id: courses.id,
      title: courses.title,
      slug: courses.slug,
      description: courses.description,
      coverImageUrl: courses.coverImageUrl,
      price: courses.price,
      pppEnabled: courses.pppEnabled,
      status: courses.status,
      instructorName: users.name,
      instructorAvatarUrl: users.avatarUrl,
      categoryName: categories.name,
    })
    .from(courses)
    .innerJoin(users, eq(courses.instructorId, users.id))
    .innerJoin(categories, eq(courses.categoryId, categories.id))
    .where(eq(courses.slug, slug))
    .get();

  if (!course || course.status !== CourseStatus.Published) return undefined;

  const rows = db
    .select({
      moduleId: modules.id,
      moduleTitle: modules.title,
      lessonId: lessons.id,
      lessonTitle: lessons.title,
      durationMinutes: lessons.durationMinutes,
    })
    .from(modules)
    .leftJoin(lessons, eq(lessons.moduleId, modules.id))
    .where(eq(modules.courseId, course.id))
    .orderBy(asc(modules.position), asc(lessons.position))
    .all();

  const outline: {
    id: number;
    title: string;
    lessons: { id: number; title: string; durationMinutes: number | null }[];
  }[] = [];
  for (const row of rows) {
    let mod = outline.find((m) => m.id === row.moduleId);
    if (!mod) {
      mod = { id: row.moduleId, title: row.moduleTitle, lessons: [] };
      outline.push(mod);
    }
    if (row.lessonId !== null && row.lessonTitle !== null) {
      mod.lessons.push({
        id: row.lessonId,
        title: row.lessonTitle,
        durationMinutes: row.durationMinutes,
      });
    }
  }

  return { ...course, outline };
}

export async function loader({ request }: Route.LoaderArgs) {
  const state = parseAndroidMockupState(new URL(request.url).searchParams);
  const currentUserId = await getCurrentUserId(request);
  const country = await resolveCountry(request);

  const currentUser = currentUserId
    ? db.select().from(users).where(eq(users.id, currentUserId)).get()
    : undefined;

  const lessonCounts = getLessonCountsByCourse();
  const completedCounts = currentUser
    ? getCompletedCountsByCourse(currentUser.id)
    : new Map<number, number>();

  const displayPrice = (price: number, pppEnabled: boolean) =>
    pppEnabled ? calculatePppPrice(price, country) : price;

  const catalog = getPublishedCourses(state.q).map((c) => ({
    id: c.id,
    title: c.title,
    slug: c.slug,
    description: c.description,
    coverImageUrl: c.coverImageUrl,
    instructorName: c.instructorName,
    categoryName: c.categoryName,
    price: displayPrice(c.price, c.pppEnabled),
    lessonCount: lessonCounts.get(c.id) ?? 0,
  }));

  const learning = currentUser
    ? getEnrolledCourses(currentUser.id).map((c) => {
        const total = lessonCounts.get(c.courseId) ?? 0;
        const completed = completedCounts.get(c.courseId) ?? 0;
        return {
          ...c,
          completedLessons: completed,
          totalLessons: total,
          progress: progressPercent(completed, total),
        };
      })
    : [];

  let course = null;
  if (state.course) {
    const detail = getCourseDetail(state.course);
    if (!detail) throw data("Course not found", { status: 404 });
    const enrolled = learning.find((l) => l.courseId === detail.id);
    course = {
      ...detail,
      price: displayPrice(detail.price, detail.pppEnabled),
      progress: enrolled?.progress ?? null,
    };
  }

  return {
    state,
    currentUser: currentUser
      ? {
          name: currentUser.name,
          email: currentUser.email,
          role: currentUser.role,
          avatarUrl: currentUser.avatarUrl ?? null,
        }
      : null,
    catalog,
    learning,
    course,
    serverTime: new Date().toISOString(),
  };
}

type LoaderData = Route.ComponentProps["loaderData"];
type CatalogCourse = LoaderData["catalog"][number];
type LearningCourse = LoaderData["learning"][number];
type CourseDetail = NonNullable<LoaderData["course"]>;

// ─── Device chrome ───

function useClock(initialIso: string) {
  const [now, setNow] = useState(() => new Date(initialIso));
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function StatusBar({ now }: { now: Date }) {
  return (
    <div className="flex h-8 shrink-0 items-center justify-between px-6 text-xs font-medium text-[#1d1b20]">
      <span suppressHydrationWarning>{formatStatusBarTime(now)}</span>
      <div className="flex items-center gap-1.5" aria-hidden>
        <Signal className="size-3.5" />
        <Wifi className="size-3.5" />
        <BatteryFull className="size-4" />
      </div>
    </div>
  );
}

function TopAppBar({
  title,
  backHref,
  trailing,
}: {
  title: string;
  backHref?: string;
  trailing?: React.ReactNode;
}) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-1 px-1">
      {backHref ? (
        <Link
          to={backHref}
          aria-label="Back"
          className="flex size-12 items-center justify-center rounded-full text-[#1d1b20] hover:bg-[#1d1b20]/8"
        >
          <ArrowLeft className="size-6" />
        </Link>
      ) : (
        <div className="w-3" />
      )}
      <h1 className="flex-1 truncate text-[22px] leading-7 text-[#1d1b20]">
        {title}
      </h1>
      {trailing}
    </header>
  );
}

const screenIcons: Record<AndroidScreen, typeof House> = {
  [AndroidScreen.Home]: House,
  [AndroidScreen.Browse]: Compass,
  [AndroidScreen.Learning]: GraduationCap,
  [AndroidScreen.Profile]: User,
};

function NavigationBar({ active }: { active: AndroidScreen }) {
  return (
    <nav
      aria-label="Primary"
      className="flex h-20 shrink-0 items-stretch bg-[#f3edf7] px-2"
    >
      {ANDROID_SCREENS.map(({ screen, label }) => {
        const Icon = screenIcons[screen];
        const isActive = screen === active;
        return (
          <Link
            key={screen}
            to={androidMockupHref({ screen })}
            aria-current={isActive ? "page" : undefined}
            className="flex flex-1 flex-col items-center justify-center gap-1"
          >
            <span
              className={cn(
                "flex h-8 w-16 items-center justify-center rounded-full transition-colors",
                isActive ? "bg-[#e8def8] text-[#1d192b]" : "text-[#49454f]"
              )}
            >
              <Icon className="size-6" strokeWidth={isActive ? 2.25 : 1.75} />
            </span>
            <span
              className={cn(
                "text-xs",
                isActive ? "font-semibold text-[#1d1b20]" : "text-[#49454f]"
              )}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

function GestureBar() {
  return (
    <div className="flex h-5 shrink-0 items-center justify-center bg-[#f3edf7]">
      <div className="h-1 w-28 rounded-full bg-[#1d1b20]/40" />
    </div>
  );
}

function LinearProgress({ value }: { value: number }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-1 w-full overflow-hidden rounded-full bg-[#e8def8]"
    >
      <div
        className="h-full rounded-full bg-[#6750a4]"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function SignedOutCard() {
  return (
    <div className="rounded-3xl bg-[#f3edf7] p-5 text-sm text-[#49454f]">
      <p className="font-medium text-[#1d1b20]">You're browsing as a guest</p>
      <p className="mt-1">
        Pick a user from the DevUI panel in the main app to see enrollments and
        progress here.
      </p>
      <Link
        to="/login"
        className="mt-4 inline-flex h-10 items-center rounded-full bg-[#6750a4] px-6 text-sm font-medium text-white"
      >
        Sign in
      </Link>
    </div>
  );
}

// ─── List items ───

function CourseListItem({
  course,
  from,
}: {
  course: CatalogCourse;
  from: AndroidScreen;
}) {
  return (
    <Link
      to={androidMockupHref({ screen: from, course: course.slug })}
      className="flex items-center gap-4 rounded-2xl px-4 py-3 hover:bg-[#1d1b20]/5"
    >
      <CourseImage
        src={course.coverImageUrl}
        alt=""
        className="size-14 shrink-0 rounded-xl object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-base text-[#1d1b20]">{course.title}</p>
        <p className="truncate text-sm text-[#49454f]">
          {course.instructorName} · {course.lessonCount} lessons
        </p>
      </div>
      <span className="shrink-0 text-sm font-medium text-[#6750a4]">
        {formatPrice(course.price)}
      </span>
    </Link>
  );
}

function LearningCard({ course }: { course: LearningCourse }) {
  return (
    <Link
      to={androidMockupHref({
        screen: AndroidScreen.Learning,
        course: course.slug,
      })}
      className="block overflow-hidden rounded-3xl bg-[#f3edf7] hover:bg-[#ece6f0]"
    >
      <CourseImage
        src={course.coverImageUrl}
        alt=""
        className="h-28 w-full object-cover"
      />
      <div className="space-y-2 p-4">
        <p className="line-clamp-2 text-base font-medium text-[#1d1b20]">
          {course.title}
        </p>
        <LinearProgress value={course.progress} />
        <p className="text-xs text-[#49454f]">
          {course.completedLessons} of {course.totalLessons} lessons ·{" "}
          {course.progress}%
        </p>
      </div>
    </Link>
  );
}

// ─── Screens ───

function HomeScreen({
  now,
  userName,
  learning,
  catalog,
}: {
  now: Date;
  userName: string | null;
  learning: LearningCourse[];
  catalog: CatalogCourse[];
}) {
  const resume = learning.find((c) => c.progress < 100);
  const firstName = userName?.split(" ")[0];

  return (
    <div className="space-y-6 px-4 pb-6">
      <div>
        <p className="text-sm text-[#49454f]" suppressHydrationWarning>
          {greetingFor(now)}
          {firstName ? "," : ""}
        </p>
        {firstName && (
          <p className="text-[28px] leading-9 text-[#1d1b20]">{firstName}</p>
        )}
      </div>

      {resume ? (
        <section aria-labelledby="resume-heading">
          <h2
            id="resume-heading"
            className="mb-2 text-sm font-medium text-[#1d1b20]"
          >
            Continue learning
          </h2>
          <Link
            to={androidMockupHref({
              screen: AndroidScreen.Home,
              course: resume.slug,
            })}
            className="flex items-center gap-4 rounded-3xl bg-[#e8def8] p-4"
          >
            <CirclePlay className="size-10 shrink-0 text-[#6750a4]" />
            <div className="min-w-0 flex-1 space-y-2">
              <p className="truncate text-base font-medium text-[#1d192b]">
                {resume.title}
              </p>
              <LinearProgress value={resume.progress} />
            </div>
          </Link>
        </section>
      ) : (
        !userName && <SignedOutCard />
      )}

      <section aria-labelledby="new-heading">
        <div className="mb-1 flex items-center justify-between">
          <h2 id="new-heading" className="text-sm font-medium text-[#1d1b20]">
            New courses
          </h2>
          <Link
            to={androidMockupHref({ screen: AndroidScreen.Browse })}
            className="text-sm font-medium text-[#6750a4]"
          >
            See all
          </Link>
        </div>
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1">
          {catalog.slice(0, 6).map((course) => (
            <Link
              key={course.id}
              to={androidMockupHref({
                screen: AndroidScreen.Home,
                course: course.slug,
              })}
              className="w-40 shrink-0 snap-start"
            >
              <CourseImage
                src={course.coverImageUrl}
                alt=""
                className="h-24 w-40 rounded-2xl object-cover"
              />
              <p className="mt-2 line-clamp-2 text-sm text-[#1d1b20]">
                {course.title}
              </p>
              <p className="text-xs text-[#49454f]">
                {formatPrice(course.price)}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function BrowseScreen({
  catalog,
  query,
}: {
  catalog: CatalogCourse[];
  query: string | undefined;
}) {
  return (
    <div className="pb-6">
      <Form method="get" action="/android" className="px-4 pb-3">
        <input type="hidden" name="screen" value={AndroidScreen.Browse} />
        <label className="flex h-14 items-center gap-3 rounded-full bg-[#ece6f0] px-4 text-[#49454f]">
          <Search className="size-5 shrink-0" />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search courses"
            className="min-w-0 flex-1 bg-transparent text-base text-[#1d1b20] outline-none placeholder:text-[#49454f]"
          />
        </label>
      </Form>

      {catalog.length === 0 ? (
        <p className="px-6 py-12 text-center text-sm text-[#49454f]">
          No courses match “{query}”.
        </p>
      ) : (
        <div className="px-0">
          {catalog.map((course) => (
            <CourseListItem
              key={course.id}
              course={course}
              from={AndroidScreen.Browse}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function LearningScreen({
  learning,
  signedIn,
}: {
  learning: LearningCourse[];
  signedIn: boolean;
}) {
  if (!signedIn) {
    return (
      <div className="px-4">
        <SignedOutCard />
      </div>
    );
  }

  if (learning.length === 0) {
    return (
      <div className="flex flex-col items-center px-8 py-16 text-center text-[#49454f]">
        <BookOpen className="mb-4 size-12 text-[#6750a4]" />
        <p className="text-base text-[#1d1b20]">No courses yet</p>
        <p className="mt-1 text-sm">Courses you enroll in will appear here.</p>
        <Link
          to={androidMockupHref({ screen: AndroidScreen.Browse })}
          className="mt-6 inline-flex h-10 items-center rounded-full bg-[#6750a4] px-6 text-sm font-medium text-white"
        >
          Browse courses
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-3 px-4 pb-6 min-[380px]:grid-cols-2">
      {learning.map((course) => (
        <LearningCard key={course.courseId} course={course} />
      ))}
    </div>
  );
}

function ProfileScreen({
  user,
  enrolledCount,
}: {
  user: LoaderData["currentUser"];
  enrolledCount: number;
}) {
  if (!user) {
    return (
      <div className="px-4">
        <SignedOutCard />
      </div>
    );
  }

  const rows = [
    { label: "Notifications", icon: Bell, to: "/settings" },
    { label: "Settings", icon: Settings, to: "/settings" },
    { label: "Open full site", icon: BookOpen, to: "/courses" },
  ];

  return (
    <div className="pb-6">
      <div className="flex flex-col items-center px-4 pt-2 pb-6 text-center">
        <UserAvatar
          name={user.name}
          avatarUrl={user.avatarUrl}
          className="size-20 text-2xl"
        />
        <p className="mt-3 text-[22px] text-[#1d1b20]">{user.name}</p>
        <p className="text-sm text-[#49454f]">{user.email}</p>
        <span className="mt-3 rounded-lg border border-[#79747e] px-3 py-1 text-xs font-medium capitalize text-[#49454f]">
          {user.role} · {enrolledCount} enrolled
        </span>
      </div>
      <ul className="border-t border-[#cac4d0]">
        {rows.map(({ label, icon: Icon, to }) => (
          <li key={label}>
            <Link
              to={to}
              className="flex h-14 items-center gap-4 px-6 text-base text-[#1d1b20] hover:bg-[#1d1b20]/5"
            >
              <Icon className="size-6 text-[#49454f]" />
              <span className="flex-1">{label}</span>
              <ChevronRight className="size-5 text-[#49454f]" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CourseDetailScreen({ course }: { course: CourseDetail }) {
  const lessonCount = course.outline.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  );
  const totalMinutes = course.outline.reduce(
    (sum, m) =>
      sum + m.lessons.reduce((s, l) => s + (l.durationMinutes ?? 0), 0),
    0
  );

  return (
    <div className="pb-28">
      <CourseImage
        src={course.coverImageUrl}
        alt=""
        className="h-48 w-full object-cover"
      />
      <div className="space-y-3 px-4 pt-4">
        <span className="inline-block rounded-lg bg-[#e8def8] px-3 py-1 text-xs font-medium text-[#1d192b]">
          {course.categoryName}
        </span>
        <h2 className="text-2xl text-[#1d1b20]">{course.title}</h2>
        <div className="flex items-center gap-2 text-sm text-[#49454f]">
          <UserAvatar
            name={course.instructorName}
            avatarUrl={course.instructorAvatarUrl}
            className="size-6 text-[10px]"
          />
          {course.instructorName}
        </div>
        <p className="text-sm text-[#49454f]">
          {lessonCount} lessons
          {totalMinutes > 0 &&
            ` · ${formatDuration(totalMinutes, true, false, false)}`}
        </p>
        <p className="text-sm leading-6 text-[#1d1b20]">{course.description}</p>
        {course.progress !== null && (
          <div className="space-y-1 pt-1">
            <LinearProgress value={course.progress} />
            <p className="text-xs text-[#49454f]">{course.progress}% complete</p>
          </div>
        )}
      </div>

      <h3 className="px-4 pt-6 pb-2 text-sm font-medium text-[#1d1b20]">
        Course content
      </h3>
      {course.outline.map((mod, index) => (
        <details
          key={mod.id}
          open={index === 0}
          className="border-t border-[#cac4d0] [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex h-14 cursor-pointer list-none items-center gap-3 px-4 text-base text-[#1d1b20]">
            <span className="flex-1 truncate">{mod.title}</span>
            <span className="text-xs text-[#49454f]">
              {mod.lessons.length}
            </span>
          </summary>
          <ul className="pb-2">
            {mod.lessons.map((lesson) => (
              <li
                key={lesson.id}
                className="flex items-center gap-3 px-6 py-2 text-sm text-[#49454f]"
              >
                <CirclePlay className="size-4 shrink-0" />
                <span className="flex-1 truncate text-[#1d1b20]">
                  {lesson.title}
                </span>
                {lesson.durationMinutes !== null && (
                  <span>{lesson.durationMinutes}m</span>
                )}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

// ─── Page ───

export default function AndroidMockup({ loaderData }: Route.ComponentProps) {
  const { state, currentUser, catalog, learning, course, serverTime } =
    loaderData;
  const now = useClock(serverTime);
  const screenLabel =
    ANDROID_SCREENS.find((s) => s.screen === state.screen)?.label ?? "Cadence";

  const title = course
    ? ""
    : state.screen === AndroidScreen.Home
      ? "Cadence"
      : screenLabel;

  return (
    // On a real phone the mockup fills the viewport; on wider screens it sits
    // inside a device frame so it can be reviewed from a desktop browser.
    <div className="min-h-dvh bg-[#fef7ff] sm:flex sm:items-center sm:justify-center sm:bg-neutral-200 sm:py-8 dark:sm:bg-neutral-900">
      <div className="hidden sm:mr-10 sm:block sm:max-w-xs">
        <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
          Mockup
        </p>
        <h1 className="mt-1 text-3xl font-semibold text-neutral-900 dark:text-neutral-100">
          Cadence for Android
        </h1>
        <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
          A Material 3 front end for Android phones, backed by live course
          data. Open <code>/android</code> on a phone to see it full screen.
        </p>
        <Link
          to="/courses"
          className="mt-4 inline-block text-sm font-medium text-[#6750a4] underline"
        >
          Back to the web app
        </Link>
      </div>

      <div className="sm:rounded-[3rem] sm:bg-neutral-900 sm:p-3 sm:shadow-2xl">
        <div
          data-testid="android-device"
          className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#fef7ff] font-sans sm:h-[800px] sm:w-[380px] sm:rounded-[2.4rem]"
        >
          {/* Camera punch-hole */}
          <div className="pointer-events-none absolute top-2.5 left-1/2 hidden size-3 -translate-x-1/2 rounded-full bg-neutral-900 sm:block" />
          <StatusBar now={now} />
          <TopAppBar
            title={title}
            backHref={
              course ? androidMockupHref({ screen: state.screen }) : undefined
            }
            trailing={
              !course && currentUser ? (
                <Link
                  to={androidMockupHref({ screen: AndroidScreen.Profile })}
                  aria-label="Profile"
                  className="mr-2"
                >
                  <UserAvatar
                    name={currentUser.name}
                    avatarUrl={currentUser.avatarUrl}
                  />
                </Link>
              ) : null
            }
          />

          <main className="flex-1 overflow-y-auto">
            {course ? (
              <CourseDetailScreen course={course} />
            ) : state.screen === AndroidScreen.Browse ? (
              <BrowseScreen catalog={catalog} query={state.q} />
            ) : state.screen === AndroidScreen.Learning ? (
              <LearningScreen
                learning={learning}
                signedIn={currentUser !== null}
              />
            ) : state.screen === AndroidScreen.Profile ? (
              <ProfileScreen
                user={currentUser}
                enrolledCount={learning.length}
              />
            ) : (
              <HomeScreen
                now={now}
                userName={currentUser?.name ?? null}
                learning={learning}
                catalog={catalog}
              />
            )}
          </main>

          {course && (
            <Link
              to={
                course.progress !== null
                  ? `/courses/${course.slug}`
                  : `/courses/${course.slug}/purchase`
              }
              className="absolute right-4 bottom-[116px] flex h-14 items-center gap-3 rounded-2xl bg-[#eaddff] px-5 text-base font-medium text-[#21005d] shadow-lg"
            >
              <CirclePlay className="size-6" />
              {course.progress !== null
                ? "Continue"
                : course.price === 0
                  ? "Enroll free"
                  : `Enroll · ${formatPrice(course.price)}`}
            </Link>
          )}

          <NavigationBar active={state.screen} />
          <GestureBar />
        </div>
      </div>
    </div>
  );
}
