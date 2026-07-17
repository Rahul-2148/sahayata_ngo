export interface ITeam {
  _id: string;
  name: string;
  description: string;
  avatar?: string;
  createdBy: string;
  members: ITeamMember[];
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface ITeamMember {
  userId: string;
  role: 'lead' | 'member';
  joinedAt: Date;
}

export interface ITeamInvite {
  _id: string;
  teamId: string;
  email: string;
  role: 'lead' | 'member';
  status: 'pending' | 'accepted' | 'rejected';
  invitedAt: Date;
  expiresAt: Date;
}
