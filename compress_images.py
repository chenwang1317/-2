import os
from PIL import Image

def reduce_image_quality(source_folder, output_folder, quality=50):
    """
    批量降低文件夹中图片的画质。
    
    :param source_folder: 图片所在的源文件夹路径
    :param output_folder: 处理后图片保存的文件夹路径
    :param quality: 画质压缩比例 (1-95)，数值越低画质越差，体积越小。默认 50。
    """
    
    # 如果输出文件夹不存在，则创建
    if not os.path.exists(output_folder):
        os.makedirs(output_folder)

    # 支持的图片格式
    valid_extensions = ('.jpg', '.jpeg', '.png', '.webp')

    print(f"开始处理，目标画质: {quality}...")

    count = 0
    for filename in os.listdir(source_folder):
        # 检查文件后缀
        if filename.lower().endswith(valid_extensions):
            file_path = os.path.join(source_folder, filename)
            output_path = os.path.join(output_folder, filename)

            try:
                with Image.open(file_path) as img:
                    # 如果是 PNG，为了降低文件大小，通常需要转为 RGB 模式并保存为 JPG
                    # 或者保留 PNG 但开启 optimize (PNG 是无损压缩，quality 参数效果不如 JPG 明显)
                    
                    # 这里为了通用性，如果是 JPG/JPEG/WebP，直接应用 quality
                    # 如果是 PNG，仅开启优化压缩
                    
                    if img.format == 'PNG':
                        # PNG 格式特殊处理：开启 optimize
                        img.save(output_path, optimize=True)
                        print(f"[PNG优化] {filename}")
                    else:
                        # JPG/WEBP 等格式应用 quality 参数
                        # optimize=True 可以在保持画质的前提下进一步压缩一点体积
                        img.save(output_path, optimize=True, quality=quality)
                        print(f"[压缩完成] {filename}")
                    
                    count += 1
            except Exception as e:
                print(f"[出错] 无法处理 {filename}: {e}")

    print(f"--- 处理完成！共处理了 {count} 张图片 ---")
    print(f"新图片已保存在: {output_folder}")

# ================= 配置区域 =================

# 1. 把这里的路径改成你自己的文件夹路径
# Windows 用户请注意：路径中的斜杠建议用双反斜杠 \\ 或者反斜杠 /
input_dir = r"D:\Desktop\aa\falling-rose-petals\public"  
output_dir = r"D:\Desktop\aa\falling-rose-petals\public\output"

# 2. 设置画质 (1-95)。建议 30-60 之间，数值越小越模糊。
quality_level = 40 

# 运行函数
if __name__ == "__main__":
    # 简单的防止路径报错检查
    if os.path.exists(input_dir):
        reduce_image_quality(input_dir, output_dir, quality_level)
    else:
        print("错误：找不到源文件夹，请检查 input_dir 路径是否正确。")