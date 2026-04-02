import React, { useState } from 'react'
import { Layout, Menu, theme, Button, Dropdown, Breadcrumb, Badge, Popover, Tabs, List, Avatar } from 'antd'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { 
  MenuFoldOutlined, 
  MenuUnfoldOutlined, 
  LogoutOutlined,
  HomeOutlined,
  SafetyCertificateOutlined,
  BellOutlined
} from '@ant-design/icons'
import { useUserStoreHook } from '@/store/user'
import { removeToken } from '@/utils/auth'

const { Header, Sider, Content } = Layout

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()
  
  const navigate = useNavigate()
  const location = useLocation()
  const { username, avatar } = useUserStoreHook()

  const handleLogout = () => {
    removeToken()
    navigate('/login')
  }

  const items = [
    {
      key: '/welcome',
      icon: <HomeOutlined />,
      label: '首页',
    },
    {
      key: '/permission',
      icon: <SafetyCertificateOutlined />,
      label: '权限管理',
      children: [
        { key: '/permission/page/index', label: '页面权限' },
        { key: '/permission/button/router', label: '路由返回按钮权限' },
        { key: '/permission/button/login', label: '登录接口返回按钮权限' }
      ]
    },
  ]

  const dropdownItems = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出系统',
      onClick: handleLogout
    }
  ]

  // 简单处理默认展开菜单
  const openKeys = ['/' + location.pathname.split('/')[1]]

  const breadcrumbNameMap: Record<string, string> = {
    '/welcome': '首页',
    '/permission': '权限管理',
    '/permission/page': '页面权限',
    '/permission/page/index': '页面权限',
    '/permission/button': '按钮权限',
    '/permission/button/router': '路由返回按钮权限',
    '/permission/button/login': '登录接口返回按钮权限',
    '/error': '错误页面',
    '/error/403': '403',
    '/error/404': '404',
    '/error/500': '500'
  }

  const pathSnippets = location.pathname.split('/').filter((i) => i)
  const breadcrumbItems = pathSnippets.map((_, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join('/')}`
    return {
      key: url,
      title: breadcrumbNameMap[url] || url,
    }
  })
  
  const breadcrumbItemsWithHome = [
    { key: '/welcome', title: <span className="cursor-pointer" onClick={() => navigate('/welcome')}><HomeOutlined /></span> },
    ...breadcrumbItems.filter(item => item.key !== '/welcome')
  ]

  const NoticeContent = () => (
    <Tabs defaultActiveKey="1" className="w-72">
      <Tabs.TabPane tab={`通知 (3)`} key="1">
        <List
          itemLayout="horizontal"
          dataSource={[
            { title: '你收到了 14 份新周报', time: '10 分钟前' },
            { title: '你推荐的 王小明 已通过第三轮面试', time: '1 小时前' },
            { title: '这种模板可以区分多种通知类型', time: '1 天前' },
          ]}
          renderItem={(item) => (
            <List.Item className="cursor-pointer hover:bg-gray-50 px-2 transition-colors">
              <List.Item.Meta
                avatar={<Avatar src="https://gw.alipayobjects.com/zos/rmsportal/ThXAXghbEsBCCSDihZxY.png" />}
                title={<span className="text-sm font-normal">{item.title}</span>}
                description={<span className="text-xs">{item.time}</span>}
              />
            </List.Item>
          )}
        />
      </Tabs.TabPane>
      <Tabs.TabPane tab={`消息 (0)`} key="2">
        <div className="h-32 flex items-center justify-center text-gray-400">暂无消息</div>
      </Tabs.TabPane>
    </Tabs>
  )

  return (
    <Layout className="h-screen w-full">
      <Sider trigger={null} collapsible collapsed={collapsed} theme="light" className="shadow-md z-10">
        <div className="h-16 flex items-center justify-center font-bold text-xl truncate px-2">
          {collapsed ? 'PT' : 'Hawk Thin React'}
        </div>
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={openKeys}
          items={items}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }} className="flex justify-between items-center pr-6 shadow-sm z-10">
          <div className="flex items-center">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              className="w-16 h-16 text-lg"
            />
            <Breadcrumb items={breadcrumbItemsWithHome} />
          </div>
          <div className="flex items-center space-x-4">
            <Popover content={<NoticeContent />} trigger="click" placement="bottomRight" arrow={false}>
              <div className="cursor-pointer flex items-center h-16 px-3 hover:bg-gray-50 transition-colors">
                <Badge count={3} size="small">
                  <BellOutlined className="text-lg" />
                </Badge>
              </div>
            </Popover>
            <Dropdown menu={{ items: dropdownItems }} placement="bottomRight">
              <div className="flex items-center cursor-pointer hover:bg-gray-50 px-3 py-1 rounded transition-colors">
                <img src={avatar || 'https://gw.alipayobjects.com/zos/rmsportal/BiazfanxmamNRoxxVxka.png'} alt="avatar" className="w-8 h-8 rounded-full mr-2" />
                <span className="text-sm font-medium">{username}</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        <Content className="m-4 p-4 min-h-[280px] overflow-auto" style={{ background: colorBgContainer, borderRadius: borderRadiusLG }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
