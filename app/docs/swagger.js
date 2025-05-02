const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.1.0",
    info: {
      title: "Activity tracker backend API",
      version: "1.0.0",
      description: "A backend API for an activity tracking application",
    },
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        StepUpdate: {
          type: 'object',
          required: ['userId', 'steps', 'date'],
          properties: {
            userId: {
              type: 'string',
              description: 'User ID'
            },
            steps: {
              type: 'number',
              description: 'Number of steps',
              minimum: 0,
              maximum: 100000
            },
            date: {
              type: 'string',
              format: 'date',
              description: 'Date in YYYY-MM-DD format'
            }
          }
        },
        RankingEntry: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'User ID'
            },
            name: {
              type: 'string',
              description: 'User name'
            },
            steps: {
              type: 'number',
              description: 'Number of steps'
            },
            position: {
              type: 'number',
              description: 'Ranking position'
            },
            profileImage: {
              type: 'string',
              description: 'URL to user profile image'
            }
          }
        },
        Pagination: {
          type: 'object',
          properties: {
            currentPage: {
              type: 'number',
              description: 'Current page number'
            },
            pageSize: {
              type: 'number',
              description: 'Number of items per page'
            },
            totalPages: {
              type: 'number',
              description: 'Total number of pages'
            },
            totalItems: {
              type: 'number',
              description: 'Total number of items'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'VALIDATION_ERROR'
                },
                message: {
                  type: 'string',
                  example: 'Invalid input data'
                }
              }
            }
          }
        }
      }
    },
    tags: [
      {
        name: "User management",
        description: "Endpoints for user account management",
      },
      {
        name: "Activity management/Workouts",
        description: "Endpoints for workout tracking",
      },
      {
        name: "Activity management/Weight",
        description: "Endpoints for weight tracking",
      },
      {
        name: "Activity management/Goals",
        description: "Endpoints for goal tracking",
      },
      {
        name: "Rankings",
        description: "Endpoints for global rankings and step tracking",
      }
    ],
    paths: {
      '/rankings/steps': {
        post: {
          tags: ['Rankings'],
          summary: 'Update user steps',
          security: [{ BearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/StepUpdate'
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Steps updated successfully',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: {
                        type: 'boolean',
                        example: true
                      },
                      data: {
                        type: 'object',
                        properties: {
                          message: {
                            type: 'string',
                            example: 'Steps updated successfully'
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            400: {
              description: 'Validation error',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error'
                  }
                }
              }
            }
          }
        }
      },
      '/rankings/today': {
        get: {
          tags: ['Rankings'],
          summary: 'Get today\'s global rankings',
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              in: 'query',
              name: 'page',
              schema: {
                type: 'integer',
                default: 1,
                minimum: 1
              },
              description: 'Page number'
            },
            {
              in: 'query',
              name: 'pageSize',
              schema: {
                type: 'integer',
                default: 20,
                minimum: 1,
                maximum: 100
              },
              description: 'Number of items per page'
            }
          ],
          responses: {
            200: {
              description: 'List of rankings',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: {
                        type: 'boolean',
                        example: true
                      },
                      data: {
                        type: 'object',
                        properties: {
                          rankings: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/RankingEntry'
                            }
                          },
                          pagination: {
                            $ref: '#/components/schemas/Pagination'
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/rankings/position/{userId}': {
        get: {
          tags: ['Rankings'],
          summary: 'Get user\'s current ranking position',
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'userId',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'User ID'
            }
          ],
          responses: {
            200: {
              description: 'User ranking position',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: {
                        type: 'boolean',
                        example: true
                      },
                      data: {
                        type: 'object',
                        properties: {
                          position: {
                            type: 'number',
                            example: 1
                          },
                          steps: {
                            type: 'number',
                            example: 10000
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: {
              description: 'User not found',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/Error'
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  apis: ["./app/routes/*.js"],
};

const openapiSpecification = swaggerJsdoc(options);
module.exports = openapiSpecification;
