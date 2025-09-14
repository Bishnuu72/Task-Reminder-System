import React from 'react'

const Body = () => {
  const tasks = [
    {
      name: "Swift Tech",
      title: "Sample Task 01",
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dignissimos distinctio eius quaerat vero nostrum fuga assumenda suscipit blanditiis maxime libero. Dicta consequatur vero minima culpa expedita consectetur exercitationem molestias optio!",
    },
    {
      name: "Swift Tech1",
      title: "Sample Task 02",
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dignissimos distinctio eius quaerat vero nostrum fuga assumenda suscipit blanditiis maxime libero. Dicta consequatur vero minima culpa expedita consectetur exercitationem molestias optio!",
    },
    {
      name: "Swift Tech",
      title: "Sample Task 01",
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dignissimos distinctio eius quaerat vero nostrum fuga assumenda suscipit blanditiis maxime libero. Dicta consequatur vero minima culpa expedita consectetur exercitationem molestias optio!",
    },
    {
      name: "Swift Tech1",
      title: "Sample Task 02",
      desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dignissimos distinctio eius quaerat vero nostrum fuga assumenda suscipit blanditiis maxime libero. Dicta consequatur vero minima culpa expedita consectetur exercitationem molestias optio!",
    }
  ]

  return (
    <div className='container body-details'>
      <div className="body-title">-----Today's Task-----</div>
      <div className="row">
        {tasks.map((task, index) => (
          <div className="col-md-6" key={index}>
            <div className="card body-card">
              <div className="admin">{task.name}</div>
              <div className="task-title">{task.title}</div>
              <div className="task-desc">{task.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Body
