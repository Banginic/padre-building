


function ProjectCategorySkeleton() {
    const myArray = [1,2,3,4,5,6]
  return (
    <div className="flex items-center justify-center gap-2">
        {
            myArray.map((item) => (
                <div key={item} className="h-10 w-22 animate-pulse rounded-md bg-foreground/20"></div>
            ))
        }
    </div>
  )
}

export default ProjectCategorySkeleton