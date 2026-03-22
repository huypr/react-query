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

export const getItem = (id: number | string) => {
  return http.get<Student>(`students/${id}`)
}

export const updateStudent = (id: number | string, student: Student) => {
  return http.put<Student>(`students/${id}`, student)
}

export const deleteStudent = (id: string | number) => {
  return http.delete<{}>(`students/${id}`)
}
