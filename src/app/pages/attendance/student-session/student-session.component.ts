import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'skr-attendance-student-session',
  templateUrl: './student-session.component.html',
  styleUrls: ['./student-session.component.scss'],
})
export class AttendanceStudentSessionComponent implements OnInit {
    checked = false;

    dataSet = {
        'data' : [
            {
                'student_id': 1,
                'student_name': 'Azka Saputra',
                'nis' : '0001',
                'late' : false,
                'note' : '',
                'index': 1,
                'master_attendance' : [
                    {
                        'attendance_id' : 1,
                        'name' : 'PRESENT',
                    },
                    {
                        'attendance_id' : 2,
                        'name' : 'ABSENT',
                    },
                    {
                        'attendance_id' : 3,
                        'name' : 'SICK',
                    },
                    {
                        'attendance_id' : 4,
                        'name' : 'UNEXPLAINED',
                    },
                ],
            },
            {
                'student_id': 2,
                'student_name': 'Ryan Bari',
                'nis' : '0002',
                'late' : false,
                'note' : '',
                'index': 2,
                'master_attendance' : [
                    {
                        'attendance_id' : 1,
                        'name' : 'PRESENT',
                    },
                    {
                        'attendance_id' : 2,
                        'name' : 'ABSENT',
                    },
                    {
                        'attendance_id' : 3,
                        'name' : 'SICK',
                    },
                    {
                        'attendance_id' : 4,
                        'name' : 'UNEXPLAINED',
                    },
                ],
            },
            {
                'student_id': 3,
                'student_name': 'Irdias Ferdina',
                'nis' : '0003',
                'late' : false,
                'note' : '',
                'index': 3,
                'master_attendance' : [
                    {
                        'attendance_id' : 1,
                        'name' : 'PRESENT',
                    },
                    {
                        'attendance_id' : 2,
                        'name' : 'ABSENT',
                    },
                    {
                        'attendance_id' : 3,
                        'name' : 'SICK',
                    },
                    {
                        'attendance_id' : 4,
                        'name' : 'UNEXPLAINED',
                    },
                ],
            },
        ],
    };

    today = new Date();

    constructor() { }

    ngOnInit(): void {
    }
}
