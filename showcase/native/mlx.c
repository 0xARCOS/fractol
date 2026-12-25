/* MiniLibX simulada para las pruebas: guarda en $OUT lo que saldría en la
   ventana (formato PPM) y termina. */

#include <stdio.h>
#include <stdlib.h>
#include "../wasm/minilibx-linux/mlx.h"

static int	g_w;
static int	g_h;
static char	*g_shown;

void	*mlx_init(void) { return (malloc(1)); }

void	*mlx_new_window(void *mlx, int w, int h, char *title)
{
	g_w = w;
	g_h = h;
	return (mlx && title ? malloc(1) : NULL);
}

void	*mlx_new_image(void *mlx, int w, int h)
{
	return (mlx ? calloc(w * h, 4) : NULL);
}

char	*mlx_get_data_addr(void *img, int *bpp, int *line, int *endian)
{
	*bpp = 32;
	*line = g_w * 4;
	*endian = 0;
	return (img);
}

int	mlx_put_image_to_window(void *mlx, void *win, void *img, int x, int y)
{
	g_shown = img;
	return (mlx && win && x == y);
}

int	mlx_destroy_image(void *mlx, void *img) { free(img); return (!mlx); }
int	mlx_destroy_window(void *mlx, void *win) { free(win); return (!mlx); }
int	mlx_destroy_display(void *mlx) { return (!mlx); }
int	mlx_key_hook(void *win, int (*f)(), void *p) { return (win && f && p); }
int	mlx_mouse_hook(void *win, int (*f)(), void *p) { return (win && f && p); }

int	mlx_hook(void *win, int event, int mask, int (*f)(), void *p)
{
	return (win && event && mask && f && p);
}

int	mlx_loop(void *mlx)
{
	FILE	*out;
	int		i;

	out = fopen(getenv("OUT"), "wb");
	fprintf(out, "P6 %d %d 255\n", g_w, g_h);
	i = -1;
	while (++i < g_w * g_h)
	{
		fputc(g_shown[i * 4 + 2], out);
		fputc(g_shown[i * 4 + 1], out);
		fputc(g_shown[i * 4], out);
	}
	fclose(out);
	return (!mlx);
}
