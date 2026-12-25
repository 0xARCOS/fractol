/* Puente para el navegador: llama a las funciones de mandatory/src. */

#include "fract-ol.h"

int				mandelbrot(double x, double y, t_data *data);

static double	g_orbit[180003];
static unsigned	g_image[1600000];
static t_data	g_data;

double			*orbit_ptr(void) { return (g_orbit); }
unsigned		*image_ptr(void) { return (g_image); }

/* MiniLibX mínima: una sola imagen en memoria. */
void	*mlx_new_image(void *mlx, int w, int h)
{
	int	i;

	i = 0;
	while (i < w * h)
		g_image[i++] = 0;
	return (mlx ? g_image : g_image);
}

char	*mlx_get_data_addr(void *img, int *bpp, int *line, int *endian)
{
	*bpp = 32;
	*line = WIDTH * 4;
	*endian = 0;
	return ((char *)img);
}

int	mlx_destroy_image(void *mlx, void *img) { return (mlx == img); }

int	mlx_put_image_to_window(void *mlx, void *win, void *img, int x, int y)
{
	return (mlx == win && img && x == y);
}

/* La misma imagen de 1000 x 800 que muestra el programa al abrirse. */
void	window(int type)
{
	g_data = (t_data){.fractal_type = type, .zoom = 1, .max_iter = 100,
		.color_shift = 0, .sigma = 10, .rho = 28, .beta = 8.0 / 3.0,
		.lorenz_speed = 0.01, .c_real = -0.7, .c_imag = 0.27015};
	render_fractal(&g_data);
}

/* Trayectoria de n pasos de update_lorenz desde (x, 0, 0). */
void	orbit(int n, double x, double sigma, double rho, double beta)
{
	double	p[3];
	int		i;

	p[0] = x;
	p[1] = 0;
	p[2] = 0;
	g_data.sigma = sigma;
	g_data.rho = rho;
	g_data.beta = beta;
	g_data.lorenz_speed = 0.01;
	i = 0;
	while (i < n && i < 60000)
	{
		update_lorenz(&p[0], &p[1], &p[2], &g_data);
		g_orbit[i * 3] = p[0];
		g_orbit[i * 3 + 1] = p[1];
		g_orbit[i * 3 + 2] = p[2];
		i++;
	}
}

/* Mandelbrot (type 0) o Julia (type 1) en una imagen de w x h. */
void	picture(int type, int w, int h, double scale, double cx, double cy,
		int max_iter, int shift, double c_real, double c_imag)
{
	double	x;
	double	y;
	int		i;
	int		n;

	g_data.max_iter = max_iter;
	g_data.c_real = c_real;
	g_data.c_imag = c_imag;
	i = 0;
	while (i < w * h)
	{
		x = cx + (i % w - w / 2) * scale;
		y = cy + (i / w - h / 2) * scale;
		if (type == JULIA)
			n = julia(x, y, &g_data);
		else
			n = mandelbrot(x, y, &g_data);
		g_image[i++] = get_fractal_color(n, max_iter, shift);
	}
}
