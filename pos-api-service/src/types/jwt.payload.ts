import { Role } from '../models/role.model';

export interface JwtPayload {
    Uid: string;
    Username: string;
    RoleName: Role;
}
