import {
  ElButton as Button,
  ElCard as Card,
  ElContainer as Container,
  ElHeader as Header,
  ElMain as Main,
  ElForm as Form,
  ElFormItem as FormItem,
  ElInput as Input,
  ElSelect as Select,
  ElOption as Option,
  ElTable as Table,
  ElTableColumn as TableColumn,
  ElTag as Tag,
  ElRow as Row,
  ElCol as Col,
  ElProgress as Progress,
  ElTimeline as Timeline,
  ElTimelineItem as TimelineItem,
  ElTooltip as Tooltip,
  ElMessageBox as MessageBox,
} from 'element-plus'

export default function registerComponents(app) {
  app.component('Button', Button)
  app.component('Card', Card)
  app.component('Container', Container)
  app.component('Header', Header)
  app.component('Main', Main)
  app.component('Form', Form)
  app.component('FormItem', FormItem)
  app.component('Input', Input)
  app.component('Select', Select)
  app.component('Option', Option)
  app.component('Table', Table)
  app.component('TableColumn', TableColumn)
  app.component('Tag', Tag)
  app.component('Row', Row)
  app.component('Col', Col)
  app.component('Progress', Progress)
  app.component('Timeline', Timeline)
  app.component('TimelineItem', TimelineItem)
  app.component('Tooltip', Tooltip)
  
  app.config.globalProperties.$msgbox = MessageBox
  app.config.globalProperties.$alert = MessageBox.alert
  app.config.globalProperties.$confirm = MessageBox.confirm
  app.config.globalProperties.$prompt = MessageBox.prompt
}
