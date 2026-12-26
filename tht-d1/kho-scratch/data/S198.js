makeLesson("S198", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Chế độ",
        "Xây"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chế độ"
          ],
          "Xây"
        ],
        [
          [
            "set",
            "Chế độ",
            "Nối"
          ]
        ],
        [
          [
            "set",
            "Chế độ",
            "Xây"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "clear"
      ],
      [
        "up"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Đường"
      ],
      [
        "wipe",
        "Còn"
      ],
      [
        "set",
        "Đã xây",
        0
      ],
      [
        "set",
        "Đã nối",
        0
      ],
      [
        "set",
        "Thiếu",
        0
      ],
      [
        "set",
        "Ô chọn",
        0
      ],
      [
        "go",
        -150,
        -120
      ],
      [
        "penColor",
        "#687d89"
      ],
      [
        "width",
        4
      ],
      [
        "down"
      ],
      [
        "x",
        150
      ],
      [
        "up"
      ],
      [
        "go",
        -170,
        115
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Cập nhật Còn"
      ],
      [
        "say",
        [
          "join",
          "Thiếu: ",
          [
            "length",
            "Còn"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Cột",
        [
          "+",
          2,
          [
            "round",
            [
              "/",
              [
                "mx"
              ],
              90
            ]
          ]
        ]
      ],
      [
        "set",
        "Hàng",
        [
          "-",
          2,
          [
            "round",
            [
              "/",
              [
                "my"
              ],
              70
            ]
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Cột"
          ],
          3
        ],
        [
          [
            "set",
            "Cột",
            3
          ]
        ]
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Hàng"
          ],
          1
        ],
        [
          [
            "set",
            "Hàng",
            1
          ]
        ]
      ],
      [
        "set",
        "Ô chọn",
        [
          "+",
          [
            "×",
            3,
            [
              "-",
              [
                "var",
                "Hàng"
              ],
              1
            ]
          ],
          [
            "var",
            "Cột"
          ]
        ]
      ],
      [
        "set",
        "GX",
        [
          "×",
          90,
          [
            "-",
            [
              "var",
              "Cột"
            ],
            2
          ]
        ]
      ],
      [
        "set",
        "GY",
        [
          "×",
          70,
          [
            "-",
            2,
            [
              "var",
              "Hàng"
            ]
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Chế độ"
          ],
          "Xây"
        ],
        [
          [
            "if",
            [
              "not",
              [
                "contains",
                [
                  "var",
                  "Ô chọn"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Ô chọn"
                ],
                "Dãy"
              ],
              [
                "add",
                "Đã xây",
                1
              ],
              [
                "add",
                "Thiếu",
                1
              ],
              [
                "send",
                "Nhà"
              ]
            ]
          ]
        ],
        [
          [
            "if",
            [
              "và",
              [
                "contains",
                [
                  "var",
                  "Ô chọn"
                ],
                "Dãy"
              ],
              [
                "not",
                [
                  "contains",
                  [
                    "var",
                    "Ô chọn"
                  ],
                  "Đường"
                ]
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Ô chọn"
                ],
                "Đường"
              ],
              [
                "add",
                "Đã nối",
                1
              ],
              [
                "add",
                "Thiếu",
                -1
              ],
              [
                "send",
                "Lối"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Cập nhật Còn"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nhà"
      ],
      [
        "up"
      ],
      [
        "go",
        [
          "-",
          [
            "var",
            "GX"
          ],
          20
        ],
        [
          "-",
          [
            "var",
            "GY"
          ],
          20
        ]
      ],
      [
        "penColor",
        "#267c70"
      ],
      [
        "width",
        4
      ],
      [
        "down"
      ],
      [
        "dx",
        40
      ],
      [
        "dy",
        40
      ],
      [
        "dx",
        -40
      ],
      [
        "dy",
        -40
      ],
      [
        "up"
      ],
      [
        "go",
        -170,
        115
      ]
    ],
    [
      0,
      [
        "receive",
        "Lối"
      ],
      [
        "up"
      ],
      [
        "go",
        [
          "+",
          [
            "var",
            "GX"
          ],
          20
        ],
        [
          "var",
          "GY"
        ]
      ],
      [
        "penColor",
        "#d48d39"
      ],
      [
        "width",
        4
      ],
      [
        "down"
      ],
      [
        "dx",
        15
      ],
      [
        "sety",
        -120
      ],
      [
        "up"
      ],
      [
        "go",
        -170,
        115
      ]
    ],
    [
      1,
      [
        "receive",
        "Cập nhật Còn"
      ],
      [
        "wipe",
        "Còn"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "if",
            [
              "not",
              [
                "contains",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Dãy"
                ],
                "Đường"
              ]
            ],
            [
              [
                "push",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Dãy"
                ],
                "Còn"
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chế độ",
    "Ô chọn",
    "Hàng",
    "Cột",
    "GX",
    "GY",
    "Đã xây",
    "Đã nối",
    "Thiếu",
    "i"
  ],
  "lists": {
    "Dãy": [],
    "Đường": [],
    "Còn": []
  },
  "hiddenVars": [
    "Hàng",
    "Cột",
    "GX",
    "GY",
    "i"
  ],
  "bugs": [
    {
      "path": [
        5,
        9,
        2,
        0
      ],
      "kind": "condition",
      "wrong": [
        "if",
        [
          "=",
          1,
          1
        ],
        [
          [
            "push",
            [
              "var",
              "Ô chọn"
            ],
            "Dãy"
          ],
          [
            "add",
            "Đã xây",
            1
          ],
          [
            "add",
            "Thiếu",
            1
          ],
          [
            "send",
            "Nhà"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đã xây": 2,
    "Đã nối": 1,
    "Thiếu": 1,
    "list": "1,5",
    "roadList": "1",
    "missingList": "5",
    "lines": 11,
    "penLength": 825,
    "say": "Thiếu: 1"
  },
  "hint": "Lưới lớn:Thêm hàng và lối chung, cập nhật cách tính mã.",
  "positions": [
    [
      -170,
      115
    ],
    [
      -165,
      -125
    ],
    [
      0,
      0
    ],
    [
      10,
      -150
    ],
    [
      165,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    11,
    26,
    100,
    100,
    100
  ],
  "layers": [
    5,
    4,
    1,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm thẻ XÂY/NỐI đổi chế độ. Chạm ô trong lưới 3×3: Xây ô mới (không trùng), Nối chỉ khi đã xây và chưa nối. Đường đi từ cửa bên phải qua hành lang ô rồi xuống lối chung y=-120. Danh sách Còn cập nhật theo từng thao tác. Bấm Bạn nhỏ đọc số ô còn thiếu, thẻ Xóa làm mới.",
    "call": "Bản vẽ chỉ rõ khu còn thiếu đường",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -90,
              70
            ],
            "name": "Lưới khu"
          },
          {
            "point": [
              0,
              0
            ],
            "name": "Lưới khu"
          },
          {
            "point": [
              -90,
              70
            ],
            "name": "Lưới khu"
          },
          {
            "actor": 3
          },
          {
            "point": [
              -90,
              70
            ],
            "name": "Lưới khu"
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đã xây": 2,
          "Đã nối": 1,
          "Thiếu": 1,
          "list": "1,5",
          "roadList": "1",
          "missingList": "5",
          "lines": 11,
          "penLength": 825,
          "say": "Thiếu: 1"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "point": [
              90,
              -70
            ],
            "name": "Lưới khu"
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Đã xây": 0,
          "Đã nối": 0,
          "Thiếu": 0,
          "lines": 1,
          "penLength": 300,
          "roadList": "",
          "say": "Thiếu: 0"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              90,
              -70
            ],
            "name": "Lưới khu"
          },
          {
            "actor": 3
          },
          {
            "point": [
              90,
              -70
            ],
            "name": "Lưới khu"
          },
          {
            "point": [
              90,
              -70
            ],
            "name": "Lưới khu"
          }
        ],
        "expect": {
          "Đã xây": 1,
          "Đã nối": 1,
          "Thiếu": 0,
          "list": "9",
          "roadList": "9",
          "missingList": "",
          "lines": 7,
          "penLength": 525
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              0
            ],
            "name": "Lưới khu"
          },
          {
            "point": [
              90,
              70
            ],
            "name": "Lưới khu"
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Đã xây": 0,
          "Đã nối": 0,
          "Thiếu": 0,
          "lines": 1,
          "list": "",
          "roadList": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Còn": [
      6,
      85,
      94,
      100
    ]
  },
  "varPositions": {
    "Chế độ": [
      6,
      6
    ],
    "Ô chọn": [
      175,
      6
    ],
    "Đã xây": [
      6,
      34
    ],
    "Đã nối": [
      175,
      34
    ],
    "Thiếu": [
      315,
      34
    ]
  },
  "printCompact": true,
  "printSplit": 6,
  "printBreak": {
    "5": 8
  },
  "pen": true
});
