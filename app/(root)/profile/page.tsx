import { getCurrentUserData, onBoardUser } from '@/modules/auth/actions'
import { SubmissionHistory } from '@/modules/problems/components/submit-history'
import PlaylistsSection from '@/modules/profile/components/playlist-section'
import ProfileStats from '@/modules/profile/components/profile-stats'
import SolvedProblems from '@/modules/profile/components/solved-problems'
import UserInfoCard from '@/modules/profile/components/user-info-card'
import { redirect } from 'next/navigation'
import React from 'react'

const ProfilePage = async() => {
    await onBoardUser();
    const profileData = await getCurrentUserData()

    if (!profileData || "error" in profileData) {
      redirect("/sign-in");
    }

    const submissions = profileData.submissions ?? [];
    const solvedProblems = profileData.solvedProblems ?? [];
    const playlists = profileData.playlists ?? [];

  return (
    <div className='min-h-screen py-32'>
        <div className='container mx-auto px-4 max-w-7xl'>
            <UserInfoCard userData={profileData}/>

            <ProfileStats
              submissions={submissions}
              solvedCount={solvedProblems.length}
              playlistCount={playlists.length}
            />

            <SubmissionHistory submissions={submissions}/>

            <div className='grid gap-8'>
              <SolvedProblems solvedProblems={solvedProblems}/>
              <PlaylistsSection playlists={playlists} />
            </div>
        </div>
    </div>
  )
}

export default ProfilePage