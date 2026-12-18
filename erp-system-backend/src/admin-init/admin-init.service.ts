import { Injectable } from '@nestjs/common';
import { AdminService } from 'src/admin/admin.service';

@Injectable()
export class AdminInitService {
  constructor(private readonly adminService: AdminService) {}

  async initializeAdmin() {
    const username = 'admin';
    const password = process.env.ADMIN_PASSWORD || '12345'; // local dev only — set ADMIN_PASSWORD in .env

    const adminExists = await this.adminService.checkCredentials(username, password);
    if (!adminExists) {
      await this.adminService.saveAdmin(username, password);
    } else {
      console.log('Admin user already exists.');
    }
  }
}
