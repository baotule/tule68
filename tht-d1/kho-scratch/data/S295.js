makeLesson("S295", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mật",
        0
      ],
      [
        "set",
        "Chọn",
        0
      ],
      [
        "set",
        "Còn",
        3
      ],
      [
        "set",
        "Báo",
        "Chọn hoa"
      ],
      [
        "reset"
      ],
      [
        "wipe",
        "Ghé"
      ],
      [
        "repeat",
        3,
        [
          [
            "push",
            -10,
            "Ghé"
          ]
        ]
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        3,
        [
          [
            "push",
            "sẵn",
            "Dãy"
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
        "go",
        -110,
        65
      ],
      [
        "show"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        65
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        110,
        65
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Chọn",
        [
          "+",
          2,
          [
            "round",
            [
              "/",
              [
                "pos"
              ],
              110
            ]
          ]
        ]
      ],
      [
        "send",
        "Ghé"
      ]
    ],
    [
      0,
      [
        "receive",
        "Ghé"
      ],
      [
        "set",
        "T",
        [
          "-",
          [
            "timer"
          ],
          [
            "item",
            [
              "var",
              "Chọn"
            ],
            "Ghé"
          ]
        ]
      ],
      [
        "either",
        [
          "<",
          [
            "var",
            "T"
          ],
          3
        ],
        [
          [
            "set",
            "Báo",
            "Chờ"
          ]
        ],
        [
          [
            "replace",
            [
              "var",
              "Chọn"
            ],
            [
              "timer"
            ],
            "Ghé"
          ],
          [
            "add",
            "Mật",
            1
          ],
          [
            "set",
            "Báo",
            "Đã lấy"
          ],
          [
            "go",
            [
              "×",
              [
                "-",
                [
                  "var",
                  "Chọn"
                ],
                2
              ],
              110
            ],
            10
          ]
        ]
      ],
      [
        "send",
        "Báo"
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "var",
          "Báo"
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "set",
            "i",
            0
          ],
          [
            "set",
            "N",
            0
          ],
          [
            "repeat",
            3,
            [
              [
                "add",
                "i",
                1
              ],
              [
                "either",
                [
                  "<",
                  [
                    "-",
                    [
                      "timer"
                    ],
                    [
                      "item",
                      [
                        "var",
                        "i"
                      ],
                      "Ghé"
                    ]
                  ],
                  3
                ],
                [
                  [
                    "replace",
                    [
                      "var",
                      "i"
                    ],
                    [
                      "join",
                      [
                        "var",
                        "i"
                      ],
                      " chờ"
                    ],
                    "Dãy"
                  ]
                ],
                [
                  [
                    "replace",
                    [
                      "var",
                      "i"
                    ],
                    [
                      "join",
                      [
                        "var",
                        "i"
                      ],
                      " sẵn"
                    ],
                    "Dãy"
                  ],
                  [
                    "add",
                    "N",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "set",
            "Còn",
            [
              "var",
              "N"
            ]
          ],
          [
            "wait",
            0.15
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          "Sẵn: ",
          [
            "var",
            "Còn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "i",
    "Chọn",
    "T",
    "Mật",
    "Còn",
    "Báo",
    "N"
  ],
  "lists": {
    "Ghé": [
      -10,
      -10,
      -10
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "T",
    "N"
  ],
  "bugs": [
    {
      "path": [
        3,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "T"
        ],
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mật": 2,
    "Chọn": 2,
    "Còn": 1,
    "Báo": "Đã lấy",
    "x": 0
  },
  "hint": "Hoa chậm hơn:Đổi thời gian chờ thành 5 giây.",
  "positions": [
    [
      -145,
      -90
    ],
    [
      165,
      -105
    ],
    [
      -200,
      -20
    ],
    [
      175,
      115
    ],
    [
      -110,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    19,
    19,
    58
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba hoa trái-giữa-phải là ba bông riêng. Bấm hoa lấy một mật; bông đó cần 3 giây để tạo lại mật. Đồng hồ cập nhật bản đồ Hoa sẵn sàng theo thời gian thật. Ong bay tới bông đã chọn, Bướm báo còn chờ. Cờ xanh đặt lại.",
    "call": "Bản đồ chỉ các hoa sẵn sàng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -110,
              65
            ],
            "name": "Hoa"
          },
          {
            "point": [
              0,
              65
            ],
            "name": "Hoa"
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Mật": 2,
          "Chọn": 2,
          "Còn": 1,
          "Báo": "Đã lấy",
          "x": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -110,
              65
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -110,
              65
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Mật": 1,
          "Chọn": 1,
          "Báo": "Chờ",
          "x": -110
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -110,
              65
            ],
            "name": "Hoa"
          },
          {
            "delay": 3.5
          },
          {
            "point": [
              -110,
              65
            ],
            "name": "Hoa"
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Mật": 2,
          "Chọn": 1,
          "Còn": 2,
          "Báo": "Đã lấy",
          "x": -110
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              110,
              65
            ],
            "name": "Hoa"
          },
          {
            "delay": 0.3
          }
        ],
        "expect": {
          "Mật": 1,
          "Chọn": 3,
          "Còn": 2,
          "x": 110,
          "list": "1 sẵn,2 sẵn,3 chờ"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      158,
      225,
      132,
      130
    ]
  },
  "printCompact": true
});
