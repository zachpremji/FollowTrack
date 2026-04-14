import type { User } from '../types/user'
import { daysAgo, hoursAgo } from './dateHelpers'

const PASTEL_COLORS = [
  '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF',
  '#D4A5FF', '#FFC3A0', '#FF9AA2', '#B5EAD7', '#C7CEEA',
  '#E2F0CB', '#FFDAC1', '#F0E6EF', '#D5AAFF', '#A0E7E5',
  '#FBAB7E', '#F7CE68', '#85E3FF', '#B9FBC0', '#FEC89A',
]

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

function makeUser(partial: Partial<User> & { name: string; handle: string }, index: number): User {
  return {
    id: `user-${index}`,
    name: partial.name,
    handle: partial.handle,
    avatarColor: PASTEL_COLORS[index % PASTEL_COLORS.length],
    initials: getInitials(partial.name),
    followers: partial.followers ?? Math.floor(Math.random() * 10000),
    following: partial.following ?? Math.floor(Math.random() * 2000),
    posts: partial.posts ?? Math.floor(Math.random() * 500),
    iFollow: partial.iFollow ?? false,
    followsMe: partial.followsMe ?? false,
    followedMeOn: partial.followedMeOn,
    iFollowedOn: partial.iFollowedOn,
    unfollowedMeOn: partial.unfollowedMeOn,
    blockedDetectedOn: partial.blockedDetectedOn,
    viewedProfileOn: partial.viewedProfileOn,
    isNew: partial.isNew ?? false,
    isInactive: partial.isInactive ?? false,
    lastActive: partial.lastActive ?? 'Today',
    whitelisted: partial.whitelisted ?? false,
    unfollowed: partial.unfollowed ?? false,
  }
}

export function generateMockUsers(): User[] {
  const users: User[] = [
    // Mutual followers (follow each other)
    makeUser({ name: 'Emma Wilson', handle: '@emmawilson', followers: 4520, following: 890, iFollow: true, followsMe: true, followedMeOn: daysAgo(120), iFollowedOn: daysAgo(118), lastActive: 'Today' }, 0),
    makeUser({ name: 'James Chen', handle: '@jameschen', followers: 12300, following: 430, iFollow: true, followsMe: true, followedMeOn: daysAgo(90), iFollowedOn: daysAgo(88), lastActive: '2d ago' }, 1),
    makeUser({ name: 'Sofia Martinez', handle: '@sofiamtz', followers: 8900, following: 1200, iFollow: true, followsMe: true, followedMeOn: daysAgo(200), iFollowedOn: daysAgo(195), lastActive: 'Today', whitelisted: true }, 2),
    makeUser({ name: 'Liam Patel', handle: '@liampatel', followers: 3400, following: 670, iFollow: true, followsMe: true, followedMeOn: daysAgo(60), iFollowedOn: daysAgo(55), lastActive: '1d ago' }, 3),
    makeUser({ name: 'Olivia Brown', handle: '@oliviab', followers: 15600, following: 320, iFollow: true, followsMe: true, followedMeOn: daysAgo(150), iFollowedOn: daysAgo(148), lastActive: 'Today' }, 4),

    // New followers (last 30 days)
    makeUser({ name: 'Noah Kim', handle: '@noahkim', followers: 920, following: 450, followsMe: true, followedMeOn: daysAgo(0), isNew: true, lastActive: 'Today' }, 5),
    makeUser({ name: 'Ava Johnson', handle: '@avajohnson', followers: 2100, following: 780, followsMe: true, followedMeOn: daysAgo(1), isNew: true, lastActive: 'Today' }, 6),
    makeUser({ name: 'Ethan Wright', handle: '@ethanw', followers: 5600, following: 1100, followsMe: true, followedMeOn: daysAgo(3), isNew: true, lastActive: '1d ago' }, 7),
    makeUser({ name: 'Mia Garcia', handle: '@miagarcia', followers: 780, following: 340, followsMe: true, followedMeOn: daysAgo(5), isNew: true, lastActive: 'Today' }, 8),
    makeUser({ name: 'Lucas Lee', handle: '@lucaslee', followers: 3200, following: 890, followsMe: true, followedMeOn: daysAgo(12), isNew: true, lastActive: '3d ago' }, 9),
    makeUser({ name: 'Isabella Nguyen', handle: '@isabellan', followers: 4400, following: 560, followsMe: true, followedMeOn: daysAgo(18), isNew: true, lastActive: '5d ago' }, 10),
    makeUser({ name: 'Mason Taylor', handle: '@masontaylor', followers: 1500, following: 920, followsMe: true, followedMeOn: daysAgo(25), isNew: true, lastActive: 'Today' }, 11),

    // Fans (they follow me, I don't follow back)
    makeUser({ name: 'Charlotte Davis', handle: '@charlotted', followers: 670, following: 1200, followsMe: true, followedMeOn: daysAgo(45), lastActive: '2d ago' }, 12),
    makeUser({ name: 'Alexander Smith', handle: '@alexsmith', followers: 2300, following: 1800, followsMe: true, followedMeOn: daysAgo(80), lastActive: '1d ago' }, 13),
    makeUser({ name: 'Amelia Thomas', handle: '@ameliat', followers: 890, following: 2400, followsMe: true, followedMeOn: daysAgo(100), lastActive: '4d ago' }, 14),

    // Don't follow back (I follow them, they don't follow me)
    makeUser({ name: 'Benjamin Moore', handle: '@benmoore', followers: 45000, following: 120, iFollow: true, iFollowedOn: daysAgo(180), lastActive: 'Today' }, 15),
    makeUser({ name: 'Harper Anderson', handle: '@harperand', followers: 23000, following: 340, iFollow: true, iFollowedOn: daysAgo(90), lastActive: '1d ago' }, 16),
    makeUser({ name: 'Daniel Jackson', handle: '@danielj', followers: 67000, following: 200, iFollow: true, iFollowedOn: daysAgo(60), lastActive: 'Today' }, 17),
    makeUser({ name: 'Evelyn White', handle: '@evelynw', followers: 18000, following: 780, iFollow: true, iFollowedOn: daysAgo(45), lastActive: '3d ago' }, 18),
    makeUser({ name: 'Henry Harris', handle: '@henryh', followers: 9800, following: 450, iFollow: true, iFollowedOn: daysAgo(120), lastActive: '2d ago', isInactive: true }, 19),
    makeUser({ name: 'Grace Martin', handle: '@gracemart', followers: 34000, following: 560, iFollow: true, iFollowedOn: daysAgo(30), lastActive: '2mo ago', isInactive: true }, 20),

    // Lost followers (unfollowed me recently)
    makeUser({ name: 'Jack Robinson', handle: '@jackrob', followers: 1200, following: 890, iFollow: true, unfollowedMeOn: daysAgo(2), lastActive: 'Today' }, 21),
    makeUser({ name: 'Scarlett Clark', handle: '@scarlettc', followers: 3400, following: 670, unfollowedMeOn: daysAgo(5), lastActive: '1d ago' }, 22),
    makeUser({ name: 'Sebastian Lewis', handle: '@sebastianl', followers: 5600, following: 1200, iFollow: true, unfollowedMeOn: daysAgo(8), lastActive: '3d ago' }, 23),
    makeUser({ name: 'Aria Walker', handle: '@ariawalker', followers: 2100, following: 450, unfollowedMeOn: daysAgo(14), lastActive: '5d ago' }, 24),
    makeUser({ name: 'Owen Hall', handle: '@owenhall', followers: 780, following: 340, iFollow: true, unfollowedMeOn: daysAgo(20), lastActive: '1d ago' }, 25),

    // Blocked me
    makeUser({ name: 'Chloe Allen', handle: '@chloeallen', followers: 4500, following: 890, blockedDetectedOn: daysAgo(10), lastActive: 'Unknown' }, 26),
    makeUser({ name: 'William Young', handle: '@williamyoung', followers: 6700, following: 1100, blockedDetectedOn: daysAgo(30), iFollowedOn: daysAgo(60), lastActive: 'Unknown' }, 27),
    makeUser({ name: 'Zoey King', handle: '@zoeyking', followers: 2300, following: 560, blockedDetectedOn: daysAgo(5), followedMeOn: daysAgo(90), lastActive: 'Unknown' }, 28),

    // Profile viewers
    makeUser({ name: 'Leo Scott', handle: '@leoscott', followers: 1800, following: 670, viewedProfileOn: [hoursAgo(2)], followsMe: true, followedMeOn: daysAgo(40), lastActive: 'Today' }, 29),
    makeUser({ name: 'Penelope Green', handle: '@penelopeg', followers: 3400, following: 1200, viewedProfileOn: [hoursAgo(5), hoursAgo(48)], lastActive: '1d ago' }, 30),
    makeUser({ name: 'Samuel Adams', handle: '@samadams', followers: 5600, following: 890, viewedProfileOn: [hoursAgo(12)], iFollow: true, iFollowedOn: daysAgo(30), lastActive: 'Today' }, 31),
    makeUser({ name: 'Luna Baker', handle: '@lunabaker', followers: 920, following: 450, viewedProfileOn: [hoursAgo(24)], lastActive: '2d ago' }, 32),
    makeUser({ name: 'Carter Nelson', handle: '@carternelson', followers: 7800, following: 340, viewedProfileOn: [hoursAgo(1), hoursAgo(72)], followsMe: true, followedMeOn: daysAgo(15), isNew: true, lastActive: 'Today' }, 33),

    // Inactive users (I follow them)
    makeUser({ name: 'Victoria Hill', handle: '@victoriahill', followers: 2300, following: 560, iFollow: true, followsMe: true, followedMeOn: daysAgo(300), iFollowedOn: daysAgo(295), isInactive: true, lastActive: '4mo ago' }, 34),
    makeUser({ name: 'Wyatt Perez', handle: '@wyattp', followers: 4500, following: 780, iFollow: true, iFollowedOn: daysAgo(200), isInactive: true, lastActive: '6mo ago' }, 35),

    // Archived/unfollowed users
    makeUser({ name: 'Nora Campbell', handle: '@noracampbell', followers: 1200, following: 670, unfollowed: true, iFollowedOn: daysAgo(180), lastActive: '2d ago' }, 36),
    makeUser({ name: 'Eli Mitchell', handle: '@elimitch', followers: 3400, following: 890, unfollowed: true, iFollowedOn: daysAgo(90), lastActive: '1d ago' }, 37),

    // More regular followers
    makeUser({ name: 'Hannah Roberts', handle: '@hannahroberts', followers: 5600, following: 1200, followsMe: true, followedMeOn: daysAgo(70), lastActive: '1d ago' }, 38),
    makeUser({ name: 'Ryan Turner', handle: '@ryanturner', followers: 8900, following: 430, followsMe: true, iFollow: true, followedMeOn: daysAgo(50), iFollowedOn: daysAgo(48), lastActive: 'Today', whitelisted: true }, 39),
  ]

  return users
}
