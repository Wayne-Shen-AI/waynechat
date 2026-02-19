// 假的项目管理工作台
export default function FakeWorkspace() {
  const fakeProjects = [
    { id: 1, name: '移动端APP开发', status: '进行中', progress: 75, team: '前端团队' },
    { id: 2, name: 'Web平台升级', status: '进行中', progress: 60, team: '全栈团队' },
    { id: 3, name: '数据分析系统', status: '待启动', progress: 20, team: '数据团队' },
    { id: 4, name: 'API接口优化', status: '已完成', progress: 100, team: '后端团队' },
  ];

  const fakeTasks = [
    { id: 1, title: '完成用户登录模块', priority: '高', deadline: '2024-02-20' },
    { id: 2, title: '优化数据库查询性能', priority: '中', deadline: '2024-02-25' },
    { id: 3, title: '编写API文档', priority: '低', deadline: '2024-02-28' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* 统计卡片 */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-sm text-gray-500">进行中项目</div>
            <div className="text-2xl font-bold text-blue-600">8</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-sm text-gray-500">待处理任务</div>
            <div className="text-2xl font-bold text-orange-600">23</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-sm text-gray-500">团队成员</div>
            <div className="text-2xl font-bold text-green-600">15</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-sm text-gray-500">完成率</div>
            <div className="text-2xl font-bold text-purple-600">87%</div>
          </div>
        </div>

        {/* 项目列表 */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">项目概览</h2>
          </div>
          <div className="p-4">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b">
                  <th className="pb-3">项目名称</th>
                  <th className="pb-3">状态</th>
                  <th className="pb-3">进度</th>
                  <th className="pb-3">团队</th>
                </tr>
              </thead>
              <tbody>
                {fakeProjects.map((project) => (
                  <tr key={project.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 font-medium">{project.name}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs ${
                        project.status === '进行中' ? 'bg-blue-100 text-blue-700' :
                        project.status === '已完成' ? 'bg-green-100 text-green-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{project.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 text-gray-600">{project.team}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 待办任务 */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-800">待办任务</h2>
          </div>
          <div className="p-4 space-y-3">
            {fakeTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4" />
                  <div>
                    <div className="font-medium">{task.title}</div>
                    <div className="text-sm text-gray-500">截止日期: {task.deadline}</div>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  task.priority === '高' ? 'bg-red-100 text-red-700' :
                  task.priority === '中' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
