import { SlashIcon } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

import { Link, useLocation } from "react-router"

export function CustomBreadCrumbs() {

    const { pathname } = useLocation()

  return (
    <div className="ml-8">
        <Breadcrumb>
        <BreadcrumbList>
            <BreadcrumbItem>
            <BreadcrumbLink asChild>
                <Link to="/">Home</Link>
            </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
            <SlashIcon />
            </BreadcrumbSeparator>

            <BreadcrumbItem>
            <BreadcrumbLink asChild>
                <Link to={`${pathname}`}>{pathname.replace("/","")}</Link>
            </BreadcrumbLink>
            </BreadcrumbItem>

        </BreadcrumbList>
        </Breadcrumb>
    </div>
  )
}

