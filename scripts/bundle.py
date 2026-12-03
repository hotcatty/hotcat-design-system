"""Build deterministic project demo bundles with their local dependencies."""
import pathlib,zipfile,json
site=pathlib.Path(__file__).resolve().parent.parent/'site'
(site/'bundles').mkdir(exist_ok=True)
for project in sorted((site/'labs').iterdir()):
 if not project.is_dir():continue
 target=site/'bundles'/(project.name+'.zip')
 with zipfile.ZipFile(target,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9)as archive:
  for path in sorted(project.rglob('*')):
   if not path.is_file()or path.suffix=='.zip'or path.name.startswith('.'):continue
   info=zipfile.ZipInfo(project.name+'/'+path.relative_to(project).as_posix(),(2026,12,4,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o644<<16
   archive.writestr(info,path.read_bytes())
print('Built',len(list((site/'bundles').glob('*.zip'))),'complete demo bundles.')
