makeLesson("S345", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Thanh",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Về",
        0
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "A",
        0
      ],
      [
        "set",
        "B",
        0
      ]
    ],
    [
      5,
      [
        "flag"
      ],
      [
        "go",
        150,
        0
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "if",
                [
                  ">",
                  [
                    "mx"
                  ],
                  90
                ],
                [
                  [
                    "go",
                    150,
                    [
                      "my"
                    ]
                  ],
                  [
                    "set",
                    "Thanh",
                    [
                      "height"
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
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Về",
            0
          ],
          [
            "set",
            "A",
            0
          ],
          [
            "set",
            "B",
            0
          ],
          [
            "send",
            "Chạy"
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Về"
              ],
              2
            ],
            [
              [
                "add",
                "Lượt",
                1
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ],
          [
            "send",
            "Báo"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Chạy"
      ],
      [
        "show"
      ],
      [
        "go",
        -135,
        -45
      ],
      [
        "glide",
        2.5,
        150,
        -45
      ],
      [
        "either",
        [
          "<",
          [
            "math",
            "abs",
            [
              "-",
              [
                "var",
                "Thanh"
              ],
              -45
            ]
          ],
          56
        ],
        [
          [
            "glide",
            1.2,
            -135,
            -45
          ],
          [
            "set",
            "A",
            1
          ],
          [
            "add",
            "Về",
            1
          ]
        ],
        [
          [
            "hide"
          ],
          [
            "set",
            "A",
            0
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Chạy"
      ],
      [
        "show"
      ],
      [
        "go",
        -135,
        45
      ],
      [
        "glide",
        0.8,
        150,
        45
      ],
      [
        "either",
        [
          "<",
          [
            "math",
            "abs",
            [
              "-",
              [
                "var",
                "Thanh"
              ],
              45
            ]
          ],
          56
        ],
        [
          [
            "glide",
            0.65,
            -135,
            45
          ],
          [
            "set",
            "B",
            1
          ],
          [
            "add",
            "Về",
            1
          ]
        ],
        [
          [
            "hide"
          ],
          [
            "set",
            "B",
            0
          ]
        ]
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
          "join",
          [
            "join",
            "Về ",
            [
              "var",
              "Về"
            ]
          ],
          [
            "join",
            " ; lượt ",
            [
              "var",
              "Lượt"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Thanh",
    "Bận",
    "Về",
    "Lượt",
    "A",
    "B"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận",
    "Thanh",
    "A",
    "B"
  ],
  "bugs": [
    {
      "path": [
        3,
        5,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "Thanh"
            ],
            -45
          ]
        ],
        10
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Về": 2,
    "Lượt": 1,
    "A": 1,
    "B": 1,
    "thirdX": -135,
    "fifthX": -135
  },
  "hint": "Hai hàng xa hơn:Thử y=-50 và 50.",
  "positions": [
    [
      0,
      104
    ],
    [
      155,
      104
    ],
    [
      -135,
      -45
    ],
    [
      150,
      0
    ],
    [
      -135,
      45
    ],
    [
      150,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    23,
    23,
    65,
    55,
    100,
    100
  ],
  "layers": [
    3,
    3,
    4,
    1,
    4,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Kéo thanh chắn xanh dọc cạnh phải. Bấm Bạn nhỏ bắt đầu lượt. Hai bóng lướt từ trái sang phải ở hai hàng y=-45/+45, bóng vàng nhanh hơn; tới x=150, mỗi bóng chỉ trở lại nếu thanh đang cách hàng đó không quá 55. Thỏ báo số bóng trở về; cả hai mới cộng một lượt. Thử kéo thanh lên/xuống trước lượt; có thể đổi vị trí sau khi bóng nhanh đã về để đón bóng chậm.",
    "call": "Đếm những lượt cả hai bóng cùng trở về",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 4.1
          }
        ],
        "expect": {
          "Về": 2,
          "Lượt": 1,
          "A": 1,
          "B": 1,
          "thirdX": -135,
          "fifthX": -135
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                150,
                0
              ],
              [
                150,
                45
              ],
              [
                150,
                90
              ]
            ]
          },
          {
            "actor": 0
          },
          {
            "delay": 4.1
          }
        ],
        "expect": {
          "Về": 1,
          "Lượt": 0,
          "A": 0,
          "B": 1,
          "thirdVisible": 0,
          "fifthVisible": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                150,
                0
              ],
              [
                150,
                -45
              ],
              [
                150,
                -90
              ]
            ]
          },
          {
            "actor": 0
          },
          {
            "delay": 4.1
          }
        ],
        "expect": {
          "Về": 1,
          "Lượt": 0,
          "A": 1,
          "B": 0,
          "thirdVisible": 1,
          "fifthVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 4.1
          },
          {
            "actor": 0
          },
          {
            "delay": 4.1
          }
        ],
        "expect": {
          "Về": 2,
          "Lượt": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "drag": [
              [
                150,
                0
              ],
              [
                150,
                45
              ],
              [
                150,
                90
              ]
            ]
          },
          {
            "actor": 0
          },
          {
            "delay": 1
          },
          {
            "waitX": {
              "actor": 4,
              "x": -135
            }
          },
          {
            "drag": [
              [
                150,
                90
              ],
              [
                150,
                45
              ],
              [
                150,
                0
              ],
              [
                150,
                -45
              ],
              [
                150,
                -90
              ]
            ]
          },
          {
            "delay": 2.8
          }
        ],
        "expect": {
          "Về": 2,
          "Lượt": 1,
          "A": 1,
          "B": 1,
          "Thanh": -90
        }
      }
    ]
  },
  "printCompact": true
});
