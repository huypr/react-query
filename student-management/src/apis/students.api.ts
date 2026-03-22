import { Student, Students } from 'types/students.type'
import http from 'utils/http'

export const getStudent = (page: number | string, limit: number | string) => {
  return http.get<Students>('students', {
    params: {
      _page: page,
      _limit: limit
    }
  })
}

export const addStudent = (student: Omit<Student, 'id'>) => {
  return http.post<Student>('/students', student)
}
