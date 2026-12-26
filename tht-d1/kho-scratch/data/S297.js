makeLesson("S297", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "send",
        "Sân"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Chạm cuối",
        1
      ],
      [
        "set",
        "Lượt",
        1
      ],
      [
        "set",
        "Biên",
        "Trong"
      ],
      [
        "set",
        "Ra",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn người"
      ],
      [
        "go",
        0,
        0
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Chạm cuối",
        1
      ],
      [
        "set",
        "Báo",
        "Bạn chạm"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Chạm cuối",
        2
      ],
      [
        "set",
        "Báo",
        "Thỏ chạm"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      3,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Chạm cuối",
        1
      ],
      [
        "set",
        "Lượt",
        1
      ],
      [
        "set",
        "Biên",
        "Trong"
      ],
      [
        "set",
        "Ra",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Báo",
        "Chọn người"
      ],
      [
        "go",
        0,
        0
      ]
    ],
    [
      2,
      [
        "receive",
        "Sân"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "go",
        -150,
        90
      ],
      [
        "penColor",
        "#f4f9e7"
      ],
      [
        "width",
        3
      ],
      [
        "down"
      ],
      [
        "go",
        150,
        90
      ],
      [
        "go",
        150,
        -90
      ],
      [
        "go",
        -150,
        -90
      ],
      [
        "go",
        -150,
        90
      ],
      [
        "up"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Ra",
        0
      ],
      [
        "set",
        "Biên",
        "Trong"
      ],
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
            "if",
            [
              "=",
              [
                "var",
                "Ra"
              ],
              0
            ],
            [
              [
                "go",
                [
                  "mx"
                ],
                [
                  "my"
                ]
              ],
              [
                "either",
                [
                  ">",
                  [
                    "pos"
                  ],
                  150
                ],
                [
                  [
                    "set",
                    "Biên",
                    "Phải"
                  ],
                  [
                    "set",
                    "Ra",
                    1
                  ]
                ],
                [
                  [
                    "either",
                    [
                      "<",
                      [
                        "pos"
                      ],
                      -150
                    ],
                    [
                      [
                        "set",
                        "Biên",
                        "Trái"
                      ],
                      [
                        "set",
                        "Ra",
                        1
                      ]
                    ],
                    [
                      [
                        "either",
                        [
                          ">",
                          [
                            "height"
                          ],
                          90
                        ],
                        [
                          [
                            "set",
                            "Biên",
                            "Trên"
                          ],
                          [
                            "set",
                            "Ra",
                            1
                          ]
                        ],
                        [
                          [
                            "if",
                            [
                              "<",
                              [
                                "height"
                              ],
                              -90
                            ],
                            [
                              [
                                "set",
                                "Biên",
                                "Dưới"
                              ],
                              [
                                "set",
                                "Ra",
                                1
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Ra"
          ],
          1
        ],
        [
          [
            "set",
            "Lượt",
            [
              "-",
              3,
              [
                "var",
                "Chạm cuối"
              ]
            ]
          ],
          [
            "add",
            "Số",
            1
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Lượt"
              ],
              1
            ],
            [
              [
                "go",
                -120,
                -65
              ],
              [
                "set",
                "Báo",
                "Bạn nhận"
              ]
            ],
            [
              [
                "go",
                120,
                -65
              ],
              [
                "set",
                "Báo",
                "Thỏ nhận"
              ]
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "Biên"
        ]
      ]
    ]
  ],
  "vars": [
    "Chạm cuối",
    "Lượt",
    "Biên",
    "Ra",
    "Số",
    "Báo"
  ],
  "lists": {},
  "hiddenVars": [
    "Ra"
  ],
  "bugs": [
    {
      "path": [
        7,
        5,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Lượt",
        [
          "var",
          "Chạm cuối"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chạm cuối": 1,
    "Lượt": 2,
    "Biên": "Phải",
    "Ra": 1,
    "Số": 1,
    "fourthX": 120,
    "fourthY": -65,
    "Báo": "Thỏ nhận"
  },
  "hint": "Sân khác:Thử biên ngang ±170 và dọc ±100.",
  "positions": [
    [
      -170,
      -132
    ],
    [
      165,
      -132
    ],
    [
      -150,
      90
    ],
    [
      0,
      0
    ],
    [
      0,
      -130
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    12,
    65,
    66
  ],
  "layers": [
    3,
    4,
    1,
    5,
    6
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Sân giới hạn x=-150..150, y=-90..90. Bấm Bạn nhỏ (1) hoặc Thỏ (2) để chọn người chạm cuối. Kéo Bóng thật: nếu tâm vượt một biên, ghi biên đầu tiên (nếu cùng lúc ở góc thì ưu tiên biên trái/phải), chặn kéo tiếp và giao lượt cho người kia. Khi thả, bóng về điểm x -120 hoặc 120, y=-65 của lượt mới. Nếu thả trong sân, giữ bóng. Nút Xóa đặt lại.",
    "call": "Đặt bóng về đúng điểm của người được chơi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                100,
                20
              ],
              [
                175,
                20
              ],
              [
                190,
                110
              ]
            ],
            "startActor": 3
          }
        ],
        "expect": {
          "Chạm cuối": 1,
          "Lượt": 2,
          "Biên": "Phải",
          "Ra": 1,
          "Số": 1,
          "fourthX": 120,
          "fourthY": -65,
          "Báo": "Thỏ nhận"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "drag": [
              [
                0,
                0
              ],
              [
                0,
                60
              ],
              [
                0,
                115
              ]
            ],
            "startActor": 3
          }
        ],
        "expect": {
          "Chạm cuối": 2,
          "Lượt": 1,
          "Biên": "Trên",
          "Số": 1,
          "fourthX": -120,
          "fourthY": -65,
          "Báo": "Bạn nhận"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                -100,
                -40
              ],
              [
                -150,
                -90
              ]
            ],
            "startActor": 3
          }
        ],
        "expect": {
          "Lượt": 1,
          "Biên": "Trong",
          "Ra": 0,
          "Số": 0,
          "fourthX": -150,
          "fourthY": -90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "drag": [
              [
                0,
                0
              ],
              [
                -100,
                0
              ],
              [
                -180,
                0
              ]
            ],
            "startActor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Lượt": 1,
          "Biên": "Trong",
          "Số": 0,
          "fourthX": 0,
          "fourthY": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                30,
                -60
              ],
              [
                30,
                -115
              ]
            ],
            "startActor": 3
          }
        ],
        "expect": {
          "Lượt": 2,
          "Biên": "Dưới",
          "Số": 1,
          "fourthX": 120,
          "fourthY": -65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "drag": [
              [
                0,
                0
              ],
              [
                -100,
                0
              ],
              [
                -180,
                0
              ]
            ],
            "startActor": 3
          }
        ],
        "expect": {
          "Lượt": 1,
          "Biên": "Trái",
          "Số": 1,
          "fourthX": -120,
          "fourthY": -65
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                0,
                0
              ],
              [
                150,
                90
              ],
              [
                175,
                115
              ]
            ],
            "startActor": 3
          }
        ],
        "expect": {
          "Lượt": 2,
          "Biên": "Phải",
          "Số": 1,
          "fourthX": 120,
          "fourthY": -65
        }
      }
    ]
  },
  "varPositions": {
    "Chạm cuối": [
      6,
      6
    ],
    "Lượt": [
      160,
      6
    ],
    "Biên": [
      285,
      6
    ],
    "Số": [
      6,
      34
    ],
    "Báo": [
      160,
      34
    ]
  },
  "printCompact": true,
  "pen": true
});
