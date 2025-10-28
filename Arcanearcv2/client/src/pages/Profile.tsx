import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { getAuthState } from "@/lib/auth";
import { User, Trophy, Flame, BookOpen, Target, Calendar, Award } from "lucide-react";
import type { User as UserType, UserAchievement, Achievement } from "@shared/schema";

interface ProfileData {
  user: UserType;
  achievements: (UserAchievement & { achievement: Achievement })[];
  stats: {
    completedWeeks: number;
    completedChallenges: number;
    longestStreak: number;
  };
}

export default function Profile() {
  const { user } = getAuthState();

  const { data, isLoading } = useQuery<ProfileData>({
    queryKey: ["/api/profile"],
  });

  if (isLoading || !data) {
    return (
      <div className="p-6 md:p-8 space-y-6">
        <Skeleton className="h-32 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
      </div>
    );
  }

  const progress = ((user?.currentWeek || 1) / 8) * 100;

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2" data-testid="text-profile-title">
          Profile & Progress
        </h1>
        <p className="text-lg text-muted-foreground">
          Track your journey and celebrate your achievements
        </p>
      </div>

      {/* Profile Card */}
      <Card className="shadow-md">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl font-bold text-primary">
                {user?.fullName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)}
              </span>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold mb-1">{user?.fullName}</h2>
              <p className="text-muted-foreground mb-4">@{user?.username}</p>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Badge variant="outline" className="px-3 py-1">
                  <User className="h-3 w-3 mr-1" />
                  {user?.role === "admin" ? "Admin" : "Member"}
                </Badge>
                <Badge variant="outline" className="px-3 py-1">
                  <Calendar className="h-3 w-3 mr-1" />
                  Joined {new Date(user?.createdAt || "").toLocaleDateString()}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            Overall Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Week {user?.currentWeek} of 8</span>
              <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="p-3 rounded-xl bg-chart-1/10 w-fit mx-auto mb-2">
                <Target className="h-8 w-8 text-chart-1" />
              </div>
              <p className="text-2xl font-bold">{data.stats.completedWeeks}</p>
              <p className="text-sm text-muted-foreground">Weeks Completed</p>
            </div>

            <div className="text-center">
              <div className="p-3 rounded-xl bg-chart-2/10 w-fit mx-auto mb-2">
                <Flame className="h-8 w-8 text-chart-2" />
              </div>
              <p className="text-2xl font-bold">{user?.streak || 0}</p>
              <p className="text-sm text-muted-foreground">Current Streak</p>
            </div>

            <div className="text-center">
              <div className="p-3 rounded-xl bg-chart-3/10 w-fit mx-auto mb-2">
                <BookOpen className="h-8 w-8 text-chart-3" />
              </div>
              <p className="text-2xl font-bold">{user?.totalJournals || 0}</p>
              <p className="text-sm text-muted-foreground">Journal Entries</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-chart-4" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.achievements.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {data.achievements.map((userAchievement) => (
                <div
                  key={userAchievement.id}
                  className="text-center p-4 rounded-xl bg-primary/5 border border-primary/20"
                  data-testid={`badge-${userAchievement.achievement.id}`}
                >
                  <div className="text-4xl mb-2">🏆</div>
                  <p className="font-semibold text-sm mb-1">{userAchievement.achievement.name}</p>
                  <p className="text-xs text-muted-foreground mb-2">
                    {userAchievement.achievement.description}
                  </p>
                  <p className="text-xs text-primary">
                    {new Date(userAchievement.unlockedAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No achievements yet. Keep going to unlock your first badge!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
