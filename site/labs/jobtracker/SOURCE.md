# 求职跟踪：独立本机产品

依据现有 job-tracker 的 app.css 与界面行为，快照 2026-12-04。README 明确指出该目录是独立产品位置，不能视为 media-transcriber 的 /jobs 页面，也不能因功能相似就视为 Job-Hunting-Helper 的旧版。

- source.css 原样保留。lab.js 使用匿名样本重新封装状态，不复制原业务 app.js、profile.js、邮件服务或扩展。
- 7 个案例覆盖视觉、列表筛选、轮次推导、条件字段、笔试交付、分享范围与导入合并。
- 规则核对：app.js 的 syncJobStatus、examIsDoing、matches、shareJob/sharePack/backupPack、mergeImportedJobs。
- 原导入先匹配 id，再匹配公司+岗位；本例只覆盖无 id 匿名摘要。原轮次迁移不包含在本例中。
- 分享检查存在已发现冲突：shareJob 会包含 location，assertShareClean 又将 location 列为禁用。示例预览不声称真实原型导出已正常。
- 不读取投递历史、班级名单、私人资料、邮件、录音、附件、浏览器存储或外部招聘站，不提交任何数据。
