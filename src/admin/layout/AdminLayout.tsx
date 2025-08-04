import { Outlet } from "react-router"


const AdminLayout = () => {
  return (
    <div className="bg-red-500">
        <h1>AdminLayout</h1>
        <Outlet />
    </div>
  )
}

export default AdminLayout
