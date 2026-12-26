makeLesson("S298", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Tên",
        "Mai"
      ],
      [
        "set",
        "Phí",
        3
      ],
      [
        "set",
        "Tuyến",
        "A"
      ],
      [
        "set",
        "Sai tên",
        0
      ],
      [
        "set",
        "Sai phí",
        0
      ],
      [
        "set",
        "Sai tuyến",
        0
      ],
      [
        "set",
        "Đạt",
        0
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Sẵn"
          ],
          1
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Tên"
              ],
              "Mai"
            ],
            [
              [
                "set",
                "Tên",
                "Lạ"
              ]
            ],
            [
              [
                "set",
                "Tên",
                "Mai"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Sẵn"
          ],
          1
        ],
        [
          [
            "set",
            "Phí",
            [
              "-",
              5,
              [
                "var",
                "Phí"
              ]
            ]
          ],
          [
            "nextCostume"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Sẵn"
          ],
          1
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Tuyến"
              ],
              "A"
            ],
            [
              [
                "set",
                "Tuyến",
                "B"
              ]
            ],
            [
              [
                "set",
                "Tuyến",
                "A"
              ]
            ]
          ],
          [
            "nextCostume"
          ]
        ]
      ]
    ],
    [
      6,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Sẵn",
        1
      ],
      [
        "set",
        "Báo",
        "Chờ thư"
      ],
      [
        "go",
        -170,
        -20
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Sẵn"
          ],
          1
        ],
        [
          [
            "until",
            [
              "not",
              [
                "pressed"
              ]
            ],
            [
              [
                "goMouse",
                "_mouse_"
              ]
            ]
          ],
          [
            "either",
            [
              "<",
              [
                "distance",
                "Rô-bốt"
              ],
              35
            ],
            [
              [
                "set",
                "Sẵn",
                0
              ],
              [
                "either",
                [
                  "not",
                  [
                    "=",
                    [
                      "var",
                      "Tên"
                    ],
                    "Mai"
                  ]
                ],
                [
                  [
                    "add",
                    "Sai tên",
                    1
                  ],
                  [
                    "set",
                    "Báo",
                    "Sai tên"
                  ],
                  [
                    "go",
                    -135,
                    -106
                  ]
                ],
                [
                  [
                    "either",
                    [
                      "<",
                      [
                        "var",
                        "Phí"
                      ],
                      3
                    ],
                    [
                      [
                        "add",
                        "Sai phí",
                        1
                      ],
                      [
                        "set",
                        "Báo",
                        "Sai phí"
                      ],
                      [
                        "go",
                        -45,
                        -106
                      ]
                    ],
                    [
                      [
                        "either",
                        [
                          "not",
                          [
                            "=",
                            [
                              "var",
                              "Tuyến"
                            ],
                            "A"
                          ]
                        ],
                        [
                          [
                            "add",
                            "Sai tuyến",
                            1
                          ],
                          [
                            "set",
                            "Báo",
                            "Sai tuyến"
                          ],
                          [
                            "go",
                            45,
                            -106
                          ]
                        ],
                        [
                          [
                            "add",
                            "Đạt",
                            1
                          ],
                          [
                            "set",
                            "Báo",
                            "Đạt"
                          ],
                          [
                            "go",
                            135,
                            -106
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ],
              [
                "set",
                "Sẵn",
                0
              ]
            ],
            [
              [
                "go",
                -170,
                -20
              ],
              [
                "set",
                "Báo",
                "Ngoài quầy"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tên",
    "Phí",
    "Tuyến",
    "Sai tên",
    "Sai phí",
    "Sai tuyến",
    "Đạt",
    "Sẵn",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [
    "Sẵn",
    "Phí",
    "Tuyến"
  ],
  "bugs": [
    {
      "path": [
        8,
        2,
        2,
        1,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Tên"
        ],
        "Mai"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Sai tên": 1,
    "Sai phí": 0,
    "Sai tuyến": 0,
    "Đạt": 0,
    "Báo": "Sai tên",
    "thirdX": -135,
    "thirdY": -106,
    "Sẵn": 0
  },
  "hint": "Thêm loại thư:Cho tên Nam được nhận theo tuyến B và sửa thứ tự kiểm.",
  "positions": [
    [
      -160,
      75
    ],
    [
      0,
      15
    ],
    [
      -170,
      -20
    ],
    [
      0,
      85
    ],
    [
      135,
      85
    ],
    [
      0,
      -115
    ],
    [
      170,
      -35
    ]
  ],
  "upright": true,
  "sizes": [
    22,
    28,
    55,
    88,
    85,
    100,
    90
  ],
  "layers": [
    3,
    3,
    6,
    3,
    3,
    1,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn đổi tên Mai/Lạ; bấm Tem đổi phí 3/2; bấm Tuyến đổi A/B. Kéo Lá thư tới tâm Rô-bốt trong 35 bước. Kiểm theo thứ tự: tên phải Mai, phí đủ 3, tuyến A; chỉ ghi lý do sai đầu tiên, đưa thư tới một khay và tăng đúng một bộ đếm. Nút Thư mới đưa thư về nguồn, giữ thống kê. Thư đã vào khay không nhận lần nữa; thả ngoài quầy trả về.",
    "call": "Thống kê lỗi theo từng khay",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "drag": [
              [
                -170,
                -20
              ],
              [
                -80,
                0
              ],
              [
                0,
                15
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Sai tên": 1,
          "Sai phí": 0,
          "Sai tuyến": 0,
          "Đạt": 0,
          "Báo": "Sai tên",
          "thirdX": -135,
          "thirdY": -106,
          "Sẵn": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "drag": [
              [
                -170,
                -20
              ],
              [
                -80,
                0
              ],
              [
                0,
                15
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Sai tên": 0,
          "Sai phí": 1,
          "Sai tuyến": 0,
          "Đạt": 0,
          "Báo": "Sai phí",
          "thirdX": -45
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "drag": [
              [
                -170,
                -20
              ],
              [
                -80,
                0
              ],
              [
                0,
                15
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Sai tên": 0,
          "Sai phí": 0,
          "Sai tuyến": 1,
          "Đạt": 0,
          "Báo": "Sai tuyến",
          "thirdX": 45
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -170,
                -20
              ],
              [
                -80,
                0
              ],
              [
                0,
                15
              ]
            ],
            "startActor": 2
          },
          {
            "drag": [
              [
                135,
                -106
              ],
              [
                60,
                -60
              ],
              [
                0,
                15
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đạt": 1,
          "Sai tên": 0,
          "Sai phí": 0,
          "Sai tuyến": 0,
          "Báo": "Đạt",
          "thirdX": 135,
          "thirdY": -106
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -170,
                -20
              ],
              [
                -80,
                0
              ],
              [
                0,
                15
              ]
            ],
            "startActor": 2
          },
          {
            "actor": 6
          },
          {
            "actor": 3
          },
          {
            "drag": [
              [
                -170,
                -20
              ],
              [
                -80,
                0
              ],
              [
                0,
                15
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đạt": 1,
          "Sai phí": 1,
          "Báo": "Sai phí",
          "thirdX": -45
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                -170,
                -20
              ],
              [
                -100,
                -40
              ],
              [
                -80,
                -60
              ]
            ],
            "startActor": 2
          }
        ],
        "expect": {
          "Đạt": 0,
          "Sai tên": 0,
          "Báo": "Ngoài quầy",
          "thirdX": -170,
          "thirdY": -20,
          "Sẵn": 1
        }
      }
    ]
  },
  "varPositions": {
    "Tên": [
      6,
      6
    ],
    "Sai tên": [
      145,
      6
    ],
    "Sai phí": [
      300,
      6
    ],
    "Sai tuyến": [
      6,
      34
    ],
    "Đạt": [
      160,
      34
    ],
    "Báo": [
      285,
      34
    ]
  },
  "printCompact": true
});
